let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

function addJob() {
    if (!title || !skills.length) {
    alert("Enter valid job details");
    return;
}
    let title = document.getElementById("jobTitle").value;
    let skills = document.getElementById("jobSkills").value.toLowerCase().split(",");

    let job = { title, skills };
    jobs.push(job);

    localStorage.setItem("jobs", JSON.stringify(jobs));

    alert("Job Added!");
    matchJobs();
}

function matchJobs() {
    let studentSkills = document.getElementById("studentSkills").value
        .toLowerCase()
        .split(",")
        .map(s => s.trim());

    let list = document.getElementById("jobList");
    list.innerHTML = "";

    jobs.forEach(job => {
        let matchCount = job.skills.filter(skill =>
            studentSkills.includes(skill.trim())
        ).length;

        let percentage = Math.round((matchCount / job.skills.length) * 100);

        let li = document.createElement("li");

        li.innerText = job.title + " → Match: " + percentage + "%";

        if (percentage >= 50) {
            li.style.color = "green";
        } else {
            li.style.color = "red";
        }

        list.appendChild(li);
    });
}