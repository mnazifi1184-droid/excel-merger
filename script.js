const fileInput = document.getElementById('fileInput');
const mergeBtn = document.getElementById('mergeBtn');
const result = document.getElementById('result');

mergeBtn.addEventListener('click', function() {
    const files = fileInput.files;
    
    if (files.length === 0) {
        result.innerHTML = '<p style="color: red;">❌ لطفاً فایل انتخاب کنید!</p>';
        return;
    }
    
    let fileNames = '<ul>';
    for (let i = 0; i < files.length; i++) {
        fileNames += `<li>✅ ${files[i].name} (${(files[i].size / 1024).toFixed(2)} KB)</li>`;
    }
    fileNames += '</ul>';
    
    result.innerHTML = `<p style="color: green;"><strong>تعداد فایل‌ها: ${files.length}</strong></p>${fileNames}`;
});