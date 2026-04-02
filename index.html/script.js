document.addEventListener("DOMContentLoaded", function() {
  console.log("Landing Page Ready");
});

// จองคิว
function submitForm(){
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  if(!name || !phone){
    alert("กรุณากรอกข้อมูลให้ครบ");
    return;
  }

  console.log("Conversion: Booking", name, phone);

  alert("จองคิวสำเร็จ!");
}

// LINE
function trackLine(){
  console.log("Conversion: Click LINE");
}