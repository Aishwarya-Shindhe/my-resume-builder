document.getElementById('generateBtn').addEventListener('click', generateResume);
document.getElementById('scoreBtn').addEventListener('click', calculateScore);
document.getElementById('downloadBtn').addEventListener('click', downloadPDF);

function generateResume() {
    const name = document.getElementById('name').value.trim();
    const summary = document.getElementById('summary').value.trim();
    const experience = document.getElementById('experience').value.trim();
    const skills = document.getElementById('skills').value.trim();
    const education = document.getElementById('education').value.trim();
    
    if (!name || !summary || !experience || !skills || !education) {
        alert('Please fill in all resume fields.');
        return;
    }
    
    const resumeHTML = `
        <h3>${name}</h3>
        <h4>Professional Summary</h4>
        <p>${summary}</p>
        <h4>Work Experience</h4>
        <p>${experience.replace(/\n/g, '<br>')}</p>
        <h4>Skills</h4>
        <p>${skills}</p>
        <h4>Education</h4>
        <p>${education.replace(/\n/g, '<br>')}</p>
    `;
    
    document.getElementById('resumeContent').innerHTML = resumeHTML;
    document.getElementById('resumePreview').style.display = 'block';
}

function calculateScore() {
    const jobDesc = document.getElementById('jobDesc').value.trim().toLowerCase();
    const resumeText = [
        document.getElementById('summary').value,
        document.getElementById('experience').value,
        document.getElementById('skills').value,
        document.getElementById('education').value
    ].join(' ').toLowerCase();
    
    if (!jobDesc || !resumeText) {
        alert('Please fill in the job description and resume details.');
        return;
    }
    
    let score = 0;
    let feedback = [];
    
    // Keyword matching (50%): Check for exact word matches
    const jobWords = jobDesc.split(/\s+/).filter(word => word.length > 3 && !['and', 'the', 'for', 'with'].includes(word));
    const resumeWords = resumeText.split(/\s+/);
    const uniqueMatches = new Set(jobWords.filter(word => resumeWords.includes(word)));
    const keywordScore = Math.min((uniqueMatches.size / Math.max(jobWords.length, 1)) * 100, 50);
    score += keywordScore;
    feedback.push(`Keyword match: ${keywordScore.toFixed(0)}/50 (${uniqueMatches.size} matches)`);
    
    // Formatting checks (30%): Penalize for non-ATS-friendly elements
    let formatScore = 30;
    if (resumeText.includes('@') || resumeText.includes('#') || resumeText.includes('&')) formatScore -= 10;
    if (resumeText.length < 300 || resumeText.length > 2500) formatScore -= 10;
    score += formatScore;
    feedback.push(`Formatting: ${formatScore}/30 (avoid symbols, keep length 300-2500 chars)`);
    
    // Content quality (20%): Basic checks for structure
    let qualityScore = 20;
    if (resumeText.includes('increased') || resumeText.includes('managed') || resumeText.includes('developed')) qualityScore = 20;
    else qualityScore -= 5;
    score += qualityScore;
    feedback.push(`Content quality: ${qualityScore}/20 (use action verbs like 'increased' or 'managed')`);
    
    document.getElementById('scoreValue').textContent = Math.round(score);
    document.getElementById('scoreFeedback').textContent = feedback.join('. ');
    document.getElementById('scoreResult').style.display = 'block';
}

function downloadPDF() {
    const element = document.getElementById('resumeContent');
    html2pdf().from(element).save('ats-resume.pdf');
}