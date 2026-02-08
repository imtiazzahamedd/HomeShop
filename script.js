
function time() {
    const dt = document.getElementById("datetime");
    dt.innerHTML = new Date().toLocaleString();
};
time();
setInterval(time, 1000);

function Submit(event) {
    event.preventDefault();
    Swal.fire({
        title: "Registration Successful!",
        text: "Thank you for joining HomeShop.",
        icon: "success",
        draggable: true
    });
};
function login(event) {
    event.preventDefault();
    Swal.fire({
        title: "Login Successful!",
        icon: "success",
        draggable: true
    });
};