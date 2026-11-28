function checkQuiz(which){
  if(which === "listen1"){
    const chosen = document.querySelector('form[data-quiz="listen1"] input[name="q1"]:checked')?.value;
    const res = document.getElementById('res-listen1');
    // Đáp án mẫu: c
    if(!chosen){
      res.textContent = "❗ Bạn chưa chọn đáp án.";
      res.style.color = "var(--danger)";
      return;
    }
    if(chosen === "c"){
      res.textContent = "🎉 Đúng rồi! Hãy làm tiếp phần sau nhé.";
      res.style.color = "var(--success)";
    }else{
      res.textContent = "❌ Chưa đúng. Gợi ý: Hãy nghe lại và thử lần nữa.";
      res.style.color = "var(--danger)";
    }
  }

  if(which === "read1"){
    const form = document.querySelector('form[data-quiz="read1"]');
    const r1 = form.querySelector('input[name="r1"]:checked')?.value;
    const r2 = form.querySelector('input[name="r2"]:checked')?.value;

    const res = document.getElementById('res-read1');

    // Cố định đáp án mẫu theo đoạn văn:
    // r1 True, r2 False
    if(!r1 || !r2){
      res.textContent = "❗ Bạn chưa chọn đủ đáp án.";
      res.style.color = "var(--danger)";
      return;
    }

    if(r1 === "true" && r2 === "false"){
      res.textContent = "🎉 Đúng rồi! Trình đọc của bạn rất tốt.";
      res.style.color = "var(--success)";
    }else{
      res.textContent = "❌ Chưa chính xác. Kiểm tra lại đoạn văn và làm lại.";
      res.style.color = "var(--danger)";
    }
  }
}

function toggleSpeakingForm(){
  const el = document.getElementById("speakingForm");
  el.classList.toggle("hidden");
}

function saveSpeakingDraft(){
  const name = document.getElementById("studentName").value.trim();
  const link = document.getElementById("audioLink").value.trim();
  const score = document.getElementById("selfScore").value;

  const msg = document.getElementById("speakingSaved");
  if(!name){
    msg.textContent = "❗ Vui lòng nhập tên học sinh.";
    msg.style.color = "var(--danger)";
    return;
  }
  // Lưu nháp local (chỉ demo)
  localStorage.setItem("speakingDraft", JSON.stringify({name, link, score, time: Date.now()}));
  msg.textContent = "✅ Đã lưu nháp (trên thiết bị của bạn). Giáo viên có thể xem bài theo link nộp thật.";
  msg.style.color = "var(--success)";
}

function saveWriting(){
  const text = document.getElementById("writingText").value.trim();
  const msg = document.getElementById("writingSaved");
  if(text.length < 40){
    msg.textContent = "❗ Hãy viết tối thiểu ~5 câu (ít nhất khoảng 40 ký tự).";
    msg.style.color = "var(--danger)";
    return;
  }
  localStorage.setItem("writingDraft", JSON.stringify({text, time: Date.now()}));
  msg.textContent = "✅ Đã lưu nháp (trên thiết bị của bạn).";
  msg.style.color = "var(--success)";
}
