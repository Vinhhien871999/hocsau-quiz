const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js'));

let window = { thuVienDe: {} };
const questionsMap = new Map(); // question text -> array of { file, index }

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
    const file = `${key}.js`; // Assuming key matches file name based on pattern
    
    questions.forEach((q, index) => {
        const qText = q.question.trim();
        if (!questionsMap.has(qText)) {
            questionsMap.set(qText, []);
        }
        questionsMap.get(qText).push({ file, index, key });
    });
}

let hasDuplicates = false;
for (const [qText, occurrences] of questionsMap.entries()) {
    if (occurrences.length > 1) {
        hasDuplicates = true;
        console.log(`\nDuplicate Question Found: "${qText}"`);
        console.log(`Found ${occurrences.length} times in:`);
        occurrences.forEach(occ => {
            console.log(`  - File: ${occ.file} (Key: ${occ.key}), Index: ${occ.index}`);
        });
    }
}

if (!hasDuplicates) {
    console.log('\nNo duplicate questions found.');
}
