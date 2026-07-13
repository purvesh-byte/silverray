export const scrollToContact = () => {
  const contactSection = document.getElementById("contact");

  if (contactSection) {
    contactSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    const handleScrollEnd = () => {
      const nameInput = document.getElementById("name") as HTMLInputElement | null;
      if (nameInput) {
        nameInput.focus();
      }
      contactSection.removeEventListener("scroll", handleScrollEnd);
    };

    // It's tricky to know exactly when smooth scrolling ends.
    // A common approach is to use a timeout as a fallback.
    const scrollEndListener = () => {
      const nameInput = document.getElementById("name");
      if (nameInput) {
        nameInput.focus();
      }
    };
    
    // A more reliable way is to check the scroll position.
    let scrollTimeout: NodeJS.Timeout | null = null;
    const scrollListener = () => {
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
      scrollTimeout = setTimeout(scrollEndListener, 100);
    };

    window.addEventListener("scroll", scrollListener);

    // As a final fallback, focus after a set time.
    setTimeout(() => {
      const nameInput = document.getElementById("name");
      if (nameInput) {
        nameInput.focus();
      }
      window.removeEventListener("scroll", scrollListener);
    }, 1000); // 1000ms is a safe bet for most smooth scrolls
  }
};
