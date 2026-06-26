const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js') && f !== 'tong_hop.js');

let window = { thuVienDe: {} };
const uniqueQuestionsMap = new Map(); // question text -> question object

for (const file of files) {
    const filePath = path.join(dataDir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Create a new context where window is defined
    try {
        const script = new Function('window', content);
        script(window);
    } catch (e) {
        console.error(`Error executing ${file}:`, e);
        continue;
    }
}

// Now process the extracted questions
for (const key in window.thuVienDe) {
    const questions = window.thuVienDe[key];
    
    questions.forEach((q) => {
        const qText = q.question.trim();
        if (!uniqueQuestionsMap.has(qText)) {
            uniqueQuestionsMap.set(qText, q);
        }
    });
}

const uniqueQuestions = Array.from(uniqueQuestionsMap.values());
console.log(`Found ${uniqueQuestions.length} unique questions.`);

const outputContent = `if (!window.thuVienDe) window.thuVienDe = {};\n\nwindow.thuVienDe['tong_hop'] = ${JSON.stringify(uniqueQuestions, null, 2)};\n`;

const outputPath = path.join(dataDir, 'tong_hop.js');
fs.writeFileSync(outputPath, outputContent, 'utf8');
console.log(`Successfully wrote to ${outputPath}`);
