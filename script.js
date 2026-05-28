// Form submit
document.getElementById('resumeForm')?.addEventListener('submit', function(e) {
  e.preventDefault();

  const fileInput = document.getElementById('photo');
  let photoData = "";
  if(fileInput.files && fileInput.files[0]){
    const reader = new FileReader();
    reader.onload = function(e){
      photoData = e.target.result;
      saveAndRedirect(photoData);
    }
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    saveAndRedirect(photoData);
  }
});

// Save data to localStorage
function saveAndRedirect(photo){
  const data = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    github: document.getElementById('github').value,
    linkedin: document.getElementById('linkedin').value,
    about: document.getElementById('about').value,
    education: document.getElementById('education').value,
    skills: document.getElementById('skills').value,
    experience: document.getElementById('experience').value,
    photo: photo,
    font: document.getElementById('font')?.value || "Poppins",
    fontsize: document.getElementById('fontsize')?.value || "16",
    borderStyle: document.getElementById('borderStyle')?.value || "solid",
    bgcolor: document.getElementById('bgcolor')?.value || "#f9f9ff"
  };
  localStorage.setItem('resumeData', JSON.stringify(data));
  window.location.href = 'preview.html';
}

// Load data in preview
window.addEventListener('load', () => {
  const data = JSON.parse(localStorage.getItem('resumeData'));
  if(data){
    const img = document.getElementById('resPhoto');
    if(data.photo){
      img.src = data.photo;
      img.style.display = 'block';
    }

    document.getElementById('resName').innerText = data.name;
    document.getElementById('resEmail').innerText = data.email;
    document.getElementById('resPhone').innerText = data.phone;
    document.getElementById('resGit').innerText = data.github;
    document.getElementById('resLinkedIn').innerText = data.linkedin;
    document.getElementById('resAbout').innerText = data.about;
    document.getElementById('resEducation').innerText = data.education;
    document.getElementById('resSkills').innerText = data.skills;
    document.getElementById('resExperience').innerText = data.experience;

    // Apply customization
    const preview = document.getElementById('preview');
    preview.style.fontFamily = data.font;
    preview.style.fontSize = data.fontsize + "px";
    preview.style.borderStyle = data.borderStyle;
    preview.style.backgroundColor = data.bgcolor;
  }
});

// Download resume without button
function downloadResume(){
  const element = document.getElementById('preview');
  const btn = document.getElementById('downloadBtn');
  btn.style.display = 'none';

  const opt = {
    margin: 0.5,
    filename: 'Resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  };
  html2pdf().set(opt).from(element).save().then(()=>{
    btn.style.display = 'block';
  });
}
