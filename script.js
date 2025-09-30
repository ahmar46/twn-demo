function toggleMenu() {
        document.getElementById("navLinks").classList.toggle("show");
      }

      const form = document.getElementById("waitlistForm");
      const msg = document.getElementById("msg");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        msg.textContent = "🎉 Welcome to the dojo!";
        form.reset();
      });