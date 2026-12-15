const SUPABASE_URL = "https://ehuhgqsqsskgykxwvcrp.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_iRoBiJvkz7ni9jsrp_spnA_FJRdiX80";

// Connect to Supabase
const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

// Get HTML elements
const form = document.getElementById("studentForm");
const statusMessage = document.getElementById("statusMessage");
const registerBtn = document.getElementById("registerBtn");

// Handle registration
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !email) {
        statusMessage.textContent = "Please fill in all fields.";
        return;
    }

    registerBtn.disabled = true;
    statusMessage.textContent = "Saving student details...";

    try {

        const { error } = await supabaseClient
            .from("students")
            .insert([
                {
                    name: name,
                    email: email
                }
            ]);

        if (error) {
            throw error;
        }

        statusMessage.textContent =
            "Registration successful! Student saved.";

        form.reset();

    } catch (error) {

        console.error("Registration error:", error);

        statusMessage.textContent =
            "Registration failed. Please try again.";

    } finally {

        registerBtn.disabled = false;

    }

});