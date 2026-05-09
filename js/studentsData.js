

const schoolData = {
    systemInfo: {
        schoolName: "Future School", 
        version: "v2.1", 
        date: "April 30, 2026" 
    },
    payload: {
        dataBlocks: [
            {
                department: "Science", 
                content: {
                    records: [
                        {
                            studentProfile: {
                                identity: { code: "ST-101", name: "Ali Hassan" }, 
                                details: {
                                    age: 20, 
                                    subjects: [
                                        { name: "Math", score: 90 }, 
                                        { name: "Physics", score: 85 }, 
                                        { name: "Chemistry", score: 88 },
                                        { name: "Biology", score: 92 },
                                        { name: "English", score: 80 }
                                    ]
                                }
                            }
                        },
                        {
                            studentProfile: {
                                identity: { code: "ST-103", name: "Omar Zaid" },
                                details: {
                                    age: 21,
                                    subjects: [
                                        { name: "Math", score: 95 },
                                        { name: "Physics", score: 90 },
                                        { name: "Chemistry", score: 93 },
                                        { name: "Biology", score: 89 },
                                        { name: "English", score: 85 }
                                    ]
                                }
                            }
                        }
                    ]
                }
            },
            {
                department: "Literature", 
                content: {
                    records: [
                        {
                            studentProfile: {
                                identity: { code: "ST-202", name: "Sara Ahmed" }, 
                                details: {
                                    age: 19,
                                    subjects: [
                                        { name: "Arabic", score: 88 },
                                        { name: "History", score: 92 }, 
                                        { name: "Geography", score: 85 },
                                        { name: "Philosophy", score: 90 },
                                        { name: "English", score: 87 }
                                    ]
                                }
                            }
                        },
                        {
                            studentProfile: {
                                identity: { code: "ST-204", name: "Laila Nour" },
                                details: {
                                    age: 20,
                                    subjects: [
                                        { name: "Arabic", score: 95 },
                                        { name: "History", score: 88 },
                                        { name: "Geography", score: 91 },
                                        { name: "Philosophy", score: 94 },
                                        { name: "English", score: 92 }
                                    ]
                                }
                            }
                        },
                        {
                            studentProfile: {
                                identity: { code: "ST-205", name: "Hassan Ali" },
                                details: {
                                    age: 22,
                                    subjects: [
                                        { name: "Arabic", score: 80 },
                                        { name: "History", score: 75 },
                                        { name: "Geography", score: 82 },
                                        { name: "Philosophy", score: 78 },
                                        { name: "English", score: 85 }
                                    ]
                                }
                            }
                        }
                    ]
                }
            }
        ]
    }
};

