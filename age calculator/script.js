const birthInput = document.getElementById("birthdate");
const result = document.getElementById("result");

// Prevent future dates
birthInput.max = new Date().toISOString().split("T")[0];

// Load saved date
window.onload = () => {
    const savedDate = localStorage.getItem("birthdate");
    if (savedDate) {
        birthInput.value = savedDate;
        calculateAge();
    }
};

let timer;

function calculateAge() {
    clearInterval(timer);

    const birthdate = birthInput.value;

    // Validation: empty
    if (!birthdate) {
        showError("Please select your birth date.");
        return;
    }

    const birthDate = new Date(birthdate);
    const today = new Date();

    // Validation: future date
    if (birthDate > today) {
        showError("Birth date cannot be in the future.");
        return;
    }

    localStorage.setItem("birthdate", birthdate);

    timer = setInterval(() => {
        updateAge(birthDate);
    }, 1000);
}

function updateAge(birthDate) {
    const now = new Date();

    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    const nextBirthdayDays = getNextBirthdayDays(birthDate);

    result.className = "alert alert-success";
    result.innerHTML = `
        <strong>Your Age</strong><br>
        ${years} Years, ${months} Months, ${days} Days<br><br>
        🎉 <strong>${nextBirthdayDays}</strong> days left for your next birthday!
    `;
}

function getNextBirthdayDays(birthDate) {
    const today = new Date();
    const nextBirthday = new Date(birthDate);

    nextBirthday.setFullYear(today.getFullYear());

    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    const diff = nextBirthday - today;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function showError(message) {
    result.className = "alert alert-danger";
    result.innerText = message;
}

