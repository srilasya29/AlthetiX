const form =
document.getElementById("contactForm");

const toast =
document.getElementById("toast");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

    form.reset();

});