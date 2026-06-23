document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. Custom Cursor Animation
       ========================================== */
    const cursor = document.getElementById('custom-cursor');
    const cursorDot = document.getElementById('custom-cursor-dot');

    if (cursor && cursorDot) {
        document.addEventListener('mousemove', (e) => {
            // Smooth cursor movement using requestAnimationFrame or direct positioning
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
        });

        // Elements that trigger cursor expansions
        const interactiveSelectors = 'a, button, input, select, textarea, .service-card, #drop-zone, .bar';
        
        document.body.addEventListener('mouseover', (e) => {
            if (e.target.closest(interactiveSelectors)) {
                cursor.style.width = '50px';
                cursor.style.height = '50px';
                cursor.style.backgroundColor = 'rgba(212, 175, 55, 0.08)';
                cursor.style.borderColor = 'var(--color-accent-gold-hover)';
            }
        });

        document.body.addEventListener('mouseout', (e) => {
            if (e.target.closest(interactiveSelectors)) {
                cursor.style.width = '25px';
                cursor.style.height = '25px';
                cursor.style.backgroundColor = 'transparent';
                cursor.style.borderColor = 'var(--color-accent-gold)';
            }
        });

        // Mousedown scale down
        document.addEventListener('mousedown', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
        });
        document.addEventListener('mouseup', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    }


    /* ==========================================
       2. Financial Tax Calculator Logic
       ========================================== */
    const revenueInput = document.getElementById('annual-revenue');
    const expensesInput = document.getElementById('operating-expenses');
    const deductionsInput = document.getElementById('deductions');
    const netProfitDisplay = document.getElementById('net-profit');
    const taxDueDisplay = document.getElementById('tax-due');

    function calculateTax() {
        if (!revenueInput || !expensesInput || !deductionsInput) return;

        const revenue = parseFloat(revenueInput.value) || 0;
        const expenses = parseFloat(expensesInput.value) || 0;
        const deductions = parseFloat(deductionsInput.value) || 0;

        const netProfit = revenue - expenses - deductions;
        const taxRate = 0.20; // 20% standard corporate tax
        const taxDue = netProfit > 0 ? netProfit * taxRate : 0;

        // Formatter for SAR currency
        const formatter = new Intl.NumberFormat('en-US', {
            style: 'decimal',
            maximumFractionDigits: 0
        });

        netProfitDisplay.textContent = `${formatter.format(netProfit)} SAR`;
        taxDueDisplay.textContent = `${formatter.format(taxDue)} SAR`;
    }

    [revenueInput, expensesInput, deductionsInput].forEach(input => {
        if (input) {
            input.addEventListener('input', calculateTax);
        }
    });

    // Run initial calculation
    calculateTax();


    /* ==========================================
       3. Secure Document Upload Gateway
       ========================================== */
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const selectFilesBtn = document.getElementById('select-files-btn');
    const previewContainer = document.getElementById('uploaded-files-preview');

    if (dropZone && fileInput && selectFilesBtn) {
        selectFilesBtn.addEventListener('click', () => fileInput.click());

        fileInput.addEventListener('change', (e) => {
            handleFiles(e.target.files);
        });

        // Drag & Drop event handlers
        ['dragenter', 'dragover'].forEach(eventName => {
            dropZone.addEventListener(eventName, (e) => {
                e.preventDefault();
                dropZone.classList.add('dragover');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, (e) => {
                e.preventDefault();
                dropZone.classList.remove('dragover');
            }, false);
        });

        dropZone.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt.files;
            handleFiles(files);
        });
    }

    function handleFiles(files) {
        Array.from(files).forEach(file => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            
            // Format file size nicely
            const sizeKB = (file.size / 1024).toFixed(1);
            
            fileItem.innerHTML = `
                <div class="file-item-name">
                    <span>📄</span>
                    <span>${file.name} (${sizeKB} KB)</span>
                </div>
                <div class="file-item-remove" style="cursor: none;">Remove</div>
            `;
            
            // Remove function
            fileItem.querySelector('.file-item-remove').addEventListener('click', () => {
                fileItem.remove();
            });

            previewContainer.appendChild(fileItem);
        });
    }


    /* ==========================================
       4. Consultation Booking Gateway
       ========================================== */
    const bookingForm = document.getElementById('booking-form');
    const successMsg = document.getElementById('booking-success-message');

    if (bookingForm && successMsg) {
        // Set minimum date to today
        const dateInput = document.getElementById('booking-date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simple mockup validation
            const name = document.getElementById('client-name').value;
            const email = document.getElementById('client-email').value;
            const date = document.getElementById('booking-date').value;

            if (name && email && date) {
                bookingForm.classList.add('hidden');
                successMsg.classList.remove('hidden');
            }
        });
    }


    /* ==========================================
       5. Scroll Spy Navigation Highlight
       ========================================== */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

});
