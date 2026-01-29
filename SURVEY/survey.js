document.addEventListener('DOMContentLoaded', () => {
    
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const step3 = document.getElementById('step-3');
    const thankYou = document.getElementById('thank-you-page');

    const btnNextStep1 = document.getElementById('btn-next-step1');
    const btnNextStep2 = document.getElementById('btn-next-step2');
    const btnSubmit = document.getElementById('btn-submit');
    
    const btnBackStep2 = document.getElementById('btn-back-step2');
    const btnBackStep3 = document.getElementById('btn-back-step3');

    const headerBackLink2 = document.getElementById('header-back-link-2');
    const headerBackLink3 = document.getElementById('header-back-link-3');
    
    const dynamicArea = document.getElementById('dynamic-rating-area');
    const reservationSelect = document.getElementById('reservation-select');
    const reservationSpecifyBlock = document.getElementById('reservation-specify-block');
    
    btnNextStep1.addEventListener('click', () => {
        window.scrollTo(0, 0);
        step1.style.display = 'none';
        step2.style.display = 'block';
    });

    btnNextStep2.addEventListener('click', () => {
        window.scrollTo(0, 0);
        step2.style.display = 'none';
        step3.style.display = 'block';
    });

    btnSubmit.addEventListener('click', () => {
        window.scrollTo(0, 0);
        step3.style.display = 'none';
        thankYou.style.display = 'block';
    });

    btnBackStep2.addEventListener('click', () => {
        window.scrollTo(0, 0);
        step2.style.display = 'none';
        step1.style.display = 'block';
    });

    btnBackStep3.addEventListener('click', () => {
        window.scrollTo(0, 0);
        step3.style.display = 'none';
        step2.style.display = 'block';
    });

    if(headerBackLink2) {
        headerBackLink2.addEventListener('click', () => {
            window.scrollTo(0, 0);
            step2.style.display = 'none';
            step1.style.display = 'block';
        });
    }

    if(headerBackLink3) {
        headerBackLink3.addEventListener('click', () => {
            window.scrollTo(0, 0);
            step3.style.display = 'none';
            step2.style.display = 'block';
        });
    }

    reservationSelect.addEventListener('change', function() {
        if (this.value === 'Other') {
            reservationSpecifyBlock.style.display = 'block';
        } else {
            reservationSpecifyBlock.style.display = 'none';
        }
    });

    const checkboxes = document.querySelectorAll('.checkbox-row input[type="checkbox"]');
    
    checkboxes.forEach(chk => {
        chk.addEventListener('change', function() {
            const item = this.closest('.category-item');
            if(this.checked) {
                item.querySelector('.checkbox-row').classList.add('selected');
            } else {
                item.querySelector('.checkbox-row').classList.remove('selected');
            }
            updateDynamicRatings();
        });
    });

    function updateDynamicRatings() {
    dynamicArea.innerHTML = '';
    const selectedCategories = document.querySelectorAll('.category-item input:checked');
    
    selectedCategories.forEach(chk => {
        const container = chk.closest('.category-item');
        const catName = container.getAttribute('data-category');
        const subItems = container.getAttribute('data-sub').split(', ');
        
        const section = document.createElement('div');
        section.className = 'rating-section-block';
        
        let html = `
            <div class="dashed-line"></div>
            <p class="rating-section-title">Please rate your level of satisfaction with the following aspects of <strong>${catName}</strong></p>
            
            <div class="main-cat-headers">
                <span>Completely satisfied</span>
                <span>Not at all satisfied</span>
            </div>
            <div class="nps-scale main-cat-scale" style="margin-bottom: 20px;">
                ${renderNPSButtons(false)}
            </div>

            <div class="dynamic-feedback-container" style="display: none; margin-bottom: 40px;">
                <p class="feedback-text" style="font-size: 16px; margin-top: 20px;"></p>
                <textarea class="feedback-input" style="height: 100px;"></textarea>
            </div>

            <p class="rating-section-title" style="font-size: 15px; margin-bottom: 10px;">Please rate your level of satisfaction with each of the selected areas.</p>
            
            <div class="rating-grid-header">
                <div></div> 
                <span class="header-label not-relevant">Not relevant</span>
                <div class="scale-labels-group">
                    <span class="header-label">Completely satisfied</span>
                    <span class="header-label">Not at all satisfied</span>
                </div>
            </div>
        `;

        subItems.forEach(sub => {
            html += `
                <div class="rating-grid-row">
                    <span class="rating-grid-label">${sub}</span>
                    <div class="toggle-container">
                        <label class="toggle-switch">
                            <input type="checkbox" checked onchange="handleRowToggle(this)">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <div class="nps-mini-scale">
                        ${renderNPSButtons(true)}
                    </div>
                </div>
            `;
        });

        section.innerHTML = html;
        dynamicArea.appendChild(section);
    });
}

    function renderNPSButtons(isMini) {
        const btnClass = isMini ? 'nps-mini-btn' : 'nps-btn';
        const func = isMini ? 'handleMiniSelect(this)' : 'handleMainSelect(this)';
        let btns = '';
        for (let i = 10; i >= 1; i--) {
            btns += `<button class="${btnClass} score-${i}" data-val="${i}" onclick="${func}">${i}</button>`;
        }
        return btns;
    }

    window.handleMainSelect = function(btn) {
        const parent = btn.parentElement;
        const section = btn.closest('.rating-section-block');
        const feedbackContainer = section.querySelector('.dynamic-feedback-container');
        const feedbackText = feedbackContainer.querySelector('.feedback-text');
        
        parent.querySelectorAll('.nps-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');

        const score = parseInt(btn.getAttribute('data-val'));
        feedbackContainer.style.display = 'block';
        
        if (score >= 8) {
            feedbackText.innerText = 'We are thrilled you enjoyed your stay with us! Please tell us more about your experience.';
        } else {
            feedbackText.innerText = 'We are sorry to hear that. Please share your experience with us.';
        }
    };

    window.handleMiniSelect = function(btn) {
        const row = btn.closest('.rating-grid-row');
        if(row.classList.contains('not-relevant-row')) return;
        row.querySelectorAll('.nps-mini-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
    };

    window.handleRowToggle = function(toggle) {
        const row = toggle.closest('.rating-grid-row');
        if(!toggle.checked) {
            row.classList.add('not-relevant-row');
            row.querySelectorAll('.nps-mini-btn').forEach(btn => btn.classList.remove('selected'));
        } else {
            row.classList.remove('not-relevant-row');
        }
    };

    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isVisible = langDropdown.style.display === 'block';
        langDropdown.style.display = isVisible ? 'none' : 'block';
    });

    document.addEventListener('click', () => {
        langDropdown.style.display = 'none';
    });

    const langOptions = document.querySelectorAll('.lang-option');
    langOptions.forEach(option => {
        option.addEventListener('click', function() {
            langOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            langBtn.innerHTML = `${this.innerText} <span class="arrow">^</span>`;
        });
    });

    const npsButtons = document.querySelectorAll('.nps-btn');
    npsButtons.forEach(btn => {
        if (!btn.closest('#dynamic-rating-area')) {
            btn.addEventListener('click', function() {
                npsButtons.forEach(b => b.classList.remove('selected'));
                this.classList.add('selected');
                const score = parseInt(this.getAttribute('data-val') || this.getAttribute('data-value'));
                document.getElementById('high-score-content').style.display = score >= 8 ? 'block' : 'none';
                document.getElementById('low-score-content').style.display = score < 8 ? 'block' : 'none';
            });
        }
    });

const purposeButtons = document.querySelectorAll('.purpose-btn');
const purposeSpecifyBlock = document.getElementById('purpose-specify-block');

purposeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        purposeButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        if (this.id === 'purpose-other-btn') {
            purposeSpecifyBlock.style.display = 'block';
        } else {
            purposeSpecifyBlock.style.display = 'none';
        }
    });
});
const radioRows = document.querySelectorAll('.radio-row');
radioRows.forEach(row => {
    row.addEventListener('click', function() {
        radioRows.forEach(r => r.style.backgroundColor = '#fff');
        radioRows.forEach(r => r.style.borderColor = '#e0e0e0');
        
        this.style.backgroundColor = '#e6effa';
        this.style.borderColor = '#124c81';
    });
});

const submitBtn = document.getElementById('btn-submit');
submitBtn.addEventListener('click', () => {
    window.scrollTo(0, 0);
    document.getElementById('step-3').style.display = 'none';
    document.getElementById('thank-you-page').style.display = 'block';
});
});