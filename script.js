function validateForm() {
    let customerName = document.forms["checkout-form"]["customer"].value;
    document.forms["checkout-form"]["customer"].value = customerName.trim();
    if (customerName.trim() === "") {
        alert("way ka name! 8080 >:( ");
        return false;
    }

    return true;
}