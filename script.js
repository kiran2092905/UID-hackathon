const { run } = require("node:test");

document.addEventListener('DOMContentLoaded', function () {
   
    // ==========================================
    // MODULE 1: Live Engine Clock (Home Page Context)
    // ==========================================
    const clockContainer = document.getElementById('live-clock');
    if (clockContainer) {
        function runLiveClock() {
            const dateInstance = new Date();
            const formatOptions = {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            };
            clockContainer.textContent = dateInstance.toLocaleDateString('en-US', formatOptions);
        }
        setInterval(runLiveClock, 1000);
        runLiveClock(); // Immediate execution
    }

    // ==========================================
    // MODULE 2: Event Registration & Form Validation
    // ==========================================
    const registrationForm = document.getElementById('registrationForm');
    const participationTypeSelect = document.getElementById('participationType');
    const teamSectionContainer = document.getElementById('teamSection');

    if (registrationForm && participationTypeSelect && teamSectionContainer) {
       
        // Listen for structural team context toggles
        participationTypeSelect.addEventListener('change', function () {
            if (this.value === 'Team') {
                teamSectionContainer.style.display = 'block';
            } else {
                teamSectionContainer.style.display = 'none';
                document.getElementById('teamName').value = '';
                document.getElementById('teamMembers').value = '';
            }
        });

        // Intercept submit button for logical constraint processing
        registrationForm.addEventListener('submit', function (event) {
            event.preventDefault();

            // Extract baseline input text fragments
            const studentName = document.getElementById('studentName').value.trim();
            const regNumber = document.getElementById('regNumber').value.trim();
            const studentEmail = document.getElementById('studentEmail').value.trim();
            const mobileNumber = document.getElementById('mobileNumber').value.trim();
            const department = document.getElementById('department').value;
            const yearOfStudy = document.getElementById('yearOfStudy').value;
            const eventSelection = document.getElementById('eventSelection').value;
            const participationType = participationTypeSelect.value;

            // Rule 1: Structural verification for empty field entries
            if (!studentName || !regNumber || !studentEmail || !mobileNumber || !department || !yearOfStudy || !eventSelection) {
                alert("❌ Validation Error: Please fill out all essential mandatory fields marked with an asterisk (*).");
                return;
            }

            // Rule 2: Verify name structure composition constraints
            const namePattern = /^[A-Za-z\s]{3,50}$/;
            if (!namePattern.test(studentName)) {
                alert("❌ Validation Error: Student name must exclusively contain text letters/spaces (ranging from 3 to 50 characters).");
                return;
            }

            // Rule 3: Check registration identification block structure matching
            const regPattern = /^[A-Z0-9]{5,15}$/i;
            if (!regPattern.test(regNumber)) {
                alert("❌ Validation Error: Registration Number must be a valid alphanumeric sequence (5-15 characters, no spaces).");
                return;
            }

            // Rule 4: Verify Email routing identity strings patterns
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(studentEmail)) {
                alert("❌ Validation Error: Please provide a structurally valid email layout address string.");
                return;
            }

            // Rule 5: 10-Digit Mobile Sequence Constraints Check
            const mobilePattern = /^[6-9]\d{9}$/;
            if (!mobilePattern.test(mobileNumber)) {
                alert("❌ Validation Error: Mobile input must span exactly 10 numeric units and start with digits 6-9.");
                return;
            }

            // Rule 6: Safety check restriction preventing entrance to CLOSED events
            if (eventSelection === "CR-505") {
                alert("⛔ Registration Blocked: This selected event (CR-505) is marked CLOSED. Entries cannot be saved.");
                return;
            }

            // Rule 7: Dynamic Team allocation parameters constraint checking
            if (participationType === 'Team') {
                const teamName = document.getElementById('teamName').value.trim();
                const teamMembers = document.getElementById('teamMembers').value.trim();

                if (!teamName || !teamMembers) {
                    alert("❌ Validation Error: Both Team Name and Total Roster Member Count parameters are mandatory for team entries.");
                    return;
                }

                const numericalCount = parseInt(teamMembers, 10);
                if (isNaN(numericalCount) || numericalCount < 2 || numericalCount > 15) {
                    alert("❌ Validation Error: Total team capacity limits require sizing variables between 2 and 15 athletes.");
                    return;
                }
            }

            // Processing Completion Success Confirmation Response
            alert(`🎉 Registration Approved!\nStudent "${studentName}" has been linked successfully to Event Code: "${eventSelection}".`);
            registrationForm.reset();
            teamSectionContainer.style.display = 'none';
        });
    }

    // ==========================================
    // MODULE 3: Feedback Routing Form Validation
    // ==========================================
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const fbRegNum = document.getElementById('fbRegNum').value.trim();
            const fbEvent = document.getElementById('fbEvent').value;
            const fbComments = document.getElementById('fbComments').value.trim();
            const ratingChoice = document.querySelector('input[name="rating"]:checked').value;

            // Check field completeness metrics
            if (!fbRegNum || !fbEvent || !fbComments) {
                alert("❌ Submission Denied: Ensure all feedback form components have tracking values filled out.");
                return;
            }

            // Check if user entry formatting fits identity specifications
            const regFormatCheck = /^[A-Za-z0-9]{5,15}$/;
            if (!regFormatCheck.test(fbRegNum)) {
                alert("❌ Submission Denied: The registration identifier string format structural pattern is invalid.");
                return;
            }

            // Text commentary content richness checking bounds check
            if (fbComments.length < 10) {
                alert("❌ Submission Denied: Review evaluation comments must hold a small description (minimum 10 characters).");
                return;
            }

            // Successful Processing Signal Output
            alert(`🎉 Feedback Processed!\nThank you for reviewing Match "${fbEvent}". Your score rating (${ratingChoice}/5) has been submitted.`);
            feedbackForm.reset();
        });
    }
});