function calculateBMI() {
    let weight_value = document.getElementById("weight").value;
    let height_value = document.getElementById("height").value / 100;

    // ตรวจสอบว่าได้กรอกข้อมูลหรือไม่
    if (weight_value === "" || height_value === "") {
        alert("กรุณากรอกข้อมูล");
        return;
    }

    let bmi = weight_value / (height_value * height_value);

    // ปัดเศษทศนิยม 1 ตำแหน่ง
    bmi = bmi.toFixed(1);

    document.getElementById("bmiValue").innerText = bmi;

    let status = "";
    let desc = "";
    let width = 0;

    if (bmi < 18.5) {
        status = "น้ำหนักน้อย";
        desc = "ควรรับประทานอาหารเพิ่ม";
        width = 30;
        document.getElementById("statusText").style.color = "blue";
        document.getElementById("bmiValue").style.color = "blue";
        resultBox.style.background = "#cde8ff";
    }
    else if (bmi < 25) {
        status = "น้ำหนักปกติ";
        desc = "น้ำหนักของคุณอยู่ในเกณฑ์ที่ดี";
        width = 65;
        document.getElementById("statusText").style.color = "green";
        document.getElementById("bmiValue").style.color = "green";
        resultBox.style.background = "#e8f5ec";
    }
    else {
        status = "น้ำหนักเกิน";
        desc = "ควรควบคุมอาหารและออกกำลังกาย";
        width = 100;
        document.getElementById("statusText").style.color = "red";
        document.getElementById("bmiValue").style.color = "red";
        resultBox.style.background = "#ffd6d6";
    }

    document.getElementById("statusText").innerText = status;
    document.getElementById("descText").innerText = desc;

    document.getElementById("resultBox").style.display = "block";
}