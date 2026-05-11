
console.log("=========================================");
console.log(`المدرسة: ${schoolData.systemInfo.schoolName}`);
console.log(`التاريخ: ${schoolData.systemInfo.date}`);
console.log(`إصدار النظام: ${schoolData.systemInfo.version}`);
console.log("=========================================\n");

console.log("=== أسماء المواد المعتمدة ===");
const subjectsListScientific = ["Math", "Physics", "Chemistry", "Biology", "English"];
const subjectsListLiterary =['Arabic','History','Geography','Philosophy','English']
console.log(subjectsListScientific.join(" | ") +' => scientific course' );
console.log(subjectsListLiterary.join(" | ") +' => literary course' );

console.log("\n=== 2. تفاصيل الطلاب ودرجات كل مادة ===");

schoolData.payload.dataBlocks.forEach(block => {
    console.log(`\n========================================`);
    
    block.content.records.forEach(record => {
        const student = record.studentProfile;
        
        const totalScore = student.details.subjects.reduce((sum, sub) => sum + sub.score, 0);
        
        console.log(`طالب: ${student.identity.name}`);
        
        student.details.subjects.forEach(sub => {
            console.log(`   [${sub.name}]: ${sub.score}`);
        });
        
        console.log(`   >> المجموع الكلي: ${totalScore}`);

        console.log(`\n========================================\n`);
    });
});

console.log("\n=== 3. ملخص درجات جميع الطلاب ===");
let allStudentsSummary = [];

schoolData.payload.dataBlocks.forEach(block => {
    block.content.records.forEach(record => {
        const student = record.studentProfile;
        const total = student.details.subjects.reduce((sum, sub) => sum + sub.score, 0);
        
        console.log(`الاسم: ${student.identity.name.padEnd(12)} | المجموع: ${total}`);
        
        allStudentsSummary.push({ name: student.identity.name, total: total });
    });
});

const topStudent = allStudentsSummary.reduce((prev, current) => 
    (prev.total > current.total) ? prev : current
);

console.log("\n===============================");
console.log(`أعلى سكور: ${topStudent.name} (المجموع: ${topStudent.total})`);
console.log("===============================");


// ==========================================================

document.addEventListener('DOMContentLoaded', () => {

    let localData = localStorage.getItem('schoolData');
    let currentData = localData ? JSON.parse(localData) : schoolData;

    const saveData = () => {
        localStorage.setItem('schoolData', JSON.stringify(currentData));
    };

    const tbody = document.getElementById('studentsTableBody');
    const formSubmitBtn = document.querySelector('#addStudentForm button[type="submit"]');
    
    let editingStudentCode = null; 

    function render(filterText = "") {
        tbody.innerHTML = "";
        let allStudents = [];
        let count = 0;

        currentData.payload.dataBlocks.forEach(block => {
            block.content.records.forEach(record => {
                const student = record.studentProfile;
                const code = student.identity.code;
                
                if (student.identity.name.toLowerCase().includes(filterText.toLowerCase())) {
                    count++;
                    const total = student.details.subjects.reduce((sum, s) => sum + s.score, 0);
                    allStudents.push({ name: student.identity.name, total: total });

                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${block.department === 'Science' ? 'علمي' : 'أدبي'}</td>
                        <td><strong>${student.identity.name}</strong></td>
                        <td>
                            ${student.details.subjects.map(s => `<span class="subject-tag">${s.name}: ${s.score}</span>`).join('')}
                        </td>
                        <td class="score-badge ${total > 400 ? 'high-score' : ''}">${total}</td>
                        <td>
                            <button onclick="editStudent('${code}')" class="btn-edit">✏️</button>
                            <button onclick="deleteStudent('${code}')" class="btn-delete">🗑️</button>
                        </td>
                    `;
                    tbody.appendChild(row);
                }
            });
        });

        document.getElementById('totalStudentsCount').textContent = count;
        if (allStudents.length > 0) {
            const top = allStudents.reduce((prev, curr) => (prev.total > curr.total) ? prev : curr);
            document.getElementById('topStudentName').textContent = `${top.name} (${top.total})`;
        } else {
            document.getElementById('topStudentName').textContent = "-";
        }
    }

    window.deleteStudent = (studentCode) => {
        if (confirm('هل أنت متأكد من حذف هذا الطالب نهائياً؟')) {
            currentData.payload.dataBlocks.forEach(block => {
                block.content.records = block.content.records.filter(r => r.studentProfile.identity.code !== studentCode);
            });
            saveData();
            render(document.getElementById('searchInput').value);
        }
    };

    window.editStudent = (studentCode) => {
        let studentToEdit = null;
        let currentDept = "";

        currentData.payload.dataBlocks.forEach(block => {
            const found = block.content.records.find(r => r.studentProfile.identity.code === studentCode);
            if (found) {
                studentToEdit = found.studentProfile;
                currentDept = block.department;
            }
        });

        if (studentToEdit) {

            document.getElementById('newName').value = studentToEdit.identity.name;
            document.getElementById('newDept').value = currentDept;
            document.getElementById('s1').value = studentToEdit.details.subjects[0].score;
            document.getElementById('s2').value = studentToEdit.details.subjects[1].score;
            document.getElementById('s3').value = studentToEdit.details.subjects[2].score;
            document.getElementById('s4').value = studentToEdit.details.subjects[3].score;
            document.getElementById('s5').value = studentToEdit.details.subjects[4].score;

            editingStudentCode = studentCode;
            formSubmitBtn.textContent = "حفظ التعديلات";
            formSubmitBtn.style.backgroundColor = "#eab308";
            
            document.getElementById('addStudentForm').scrollIntoView({ behavior: 'smooth' });
        }
    };

    document.getElementById('addStudentForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('newName').value;
        const dept = document.getElementById('newDept').value;
        const scores = [
            parseInt(document.getElementById('s1').value) || 0,
            parseInt(document.getElementById('s2').value) || 0,
            parseInt(document.getElementById('s3').value) || 0,
            parseInt(document.getElementById('s4').value) || 0,
            parseInt(document.getElementById('s5').value) || 0
        ];

        const subNames = (dept === "Science") ? 
            ["Math", "Physics", "Chemistry", "Biology", "English"] : 
            ["Arabic", "History", "Geography", "Philosophy", "English"];

        const mappedSubjects = subNames.map((n, i) => ({ name: n, score: scores[i] }));

        if (editingStudentCode) {

            currentData.payload.dataBlocks.forEach(block => {
                block.content.records = block.content.records.filter(r => r.studentProfile.identity.code !== editingStudentCode);
            });

            const updatedStudent = {
                studentProfile: {
                    identity: { code: editingStudentCode, name: name },
                    details: { age: 20, subjects: mappedSubjects }
                }
            };

            const targetBlock = currentData.payload.dataBlocks.find(b => b.department === dept);
            targetBlock.content.records.push(updatedStudent);

            editingStudentCode = null;
            formSubmitBtn.textContent = "حفظ البيانات في النظام";
            formSubmitBtn.style.backgroundColor = ""; 

        } else {
            const newStudent = {
                studentProfile: {
                    identity: { code: `ST-${Date.now()}`, name: name },
                    details: { age: 20, subjects: mappedSubjects }
                }
            };
            const block = currentData.payload.dataBlocks.find(b => b.department === dept);
            block.content.records.push(newStudent);
        }

        saveData();
        render(document.getElementById('searchInput').value);
        this.reset();
    });

    document.getElementById('searchInput').addEventListener('input', (e) => render(e.target.value));
    
    if(currentData && currentData.systemInfo) {
        document.getElementById('schoolName').textContent = currentData.systemInfo.schoolName;
        document.getElementById('reportDate').textContent = currentData.systemInfo.date;
        document.getElementById('systemVersion').textContent = currentData.systemInfo.version;
    }

    render();
});