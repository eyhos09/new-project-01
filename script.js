/**
 * =======================================================
 * Hanbit High School Space Booking UI Core JavaScript
 * Features: LocalStorage, Dynamic Rendering, Mock Seeding
 * =======================================================
 */

// Application Core State
let appState = {
    selectedSlot: 'lunch', // 'lunch' or 'after-school'
    selectedSpaceId: null, // active space in workspace ('club', 'music', 'computer', 'gym')
    selectedSeatId: null,  // active seat/court selected in the workspace
    spaces: {
        club: {
            id: 'club',
            name: '동아리실',
            desc: '소그룹 모임 및 자유 토론을 위한 멀티 테이블실',
            accent: 'var(--accent-club)',
            accentGlow: 'var(--accent-club-glow)',
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
            seats: [
                { id: 'club-A', name: 'A 테이블 (토론용)', reservedBy: null },
                { id: 'club-B', name: 'B 테이블 (창작용)', reservedBy: null },
                { id: 'club-C', name: 'C 테이블 (도서용)', reservedBy: null },
                { id: 'club-D', name: 'D 테이블 (그룹용)', reservedBy: null }
            ],
            layoutClass: 'seat-grid-club',
            extraLabel: '주요 활동 내용',
            extraPlaceholder: '예: 로봇 소모임 회의'
        },
        music: {
            id: 'music',
            name: '음악실',
            desc: '피아노 연습실 및 악기 보관 연습 부스',
            accent: 'var(--accent-music)',
            accentGlow: 'var(--accent-music-glow)',
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
            seats: [
                { id: 'piano-1', name: '그랜드 피아노 1', reservedBy: null },
                { id: 'piano-2', name: '전자 건반 A', reservedBy: null },
                { id: 'piano-3', name: '전자 건반 B', reservedBy: null },
                { id: 'guitar-1', name: '통기타 부스 A', reservedBy: null },
                { id: 'guitar-2', name: '일렉기타 부스 B', reservedBy: null },
                { id: 'vocal-1', name: '보컬 연습실 1', reservedBy: null },
                { id: 'vocal-2', name: '보컬 연습실 2', reservedBy: null },
                { id: 'drum-1', name: '드럼 부스 1', reservedBy: null },
                { id: 'drum-2', name: '드럼 부스 2', reservedBy: null },
                { id: 'recording-1', name: '레코딩 믹싱 룸', reservedBy: null },
                { id: 'synth-1', name: '신디사이저 룸', reservedBy: null },
                { id: 'band-1', name: '밴드 전체 합주실', reservedBy: null }
            ],
            layoutClass: 'seat-grid-music',
            extraLabel: '연습할 악기 / 목적',
            extraPlaceholder: '예: 통기타 개인 코드 연습'
        },
        computer: {
            id: 'computer',
            name: '컴퓨터실',
            desc: '인터넷 코딩 검색, 디지털 과제 수행용 고성능 PC룸',
            accent: 'var(--accent-computer)',
            accentGlow: 'var(--accent-computer-glow)',
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
            seats: Array.from({ length: 30 }, (_, i) => ({
                id: `pc-${String(i+1).padStart(2, '0')}`,
                name: `PC ${String(i+1).padStart(2, '0')}`,
                reservedBy: null
            })),
            layoutClass: 'seat-grid-computer',
            extraLabel: '수행 과제 / 프로그램',
            extraPlaceholder: '예: 정보 교과 파이썬 코딩 과제'
        },
        gym: {
            id: 'gym',
            name: '체육관',
            desc: '배드민턴 코트, 탁구 테이블, 하프 농구 코트 스포티 스페이스',
            accent: 'var(--accent-gym)',
            accentGlow: 'var(--accent-gym-glow)',
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M6 12A6 6 0 0 1 18 12M12 6A6 6 0 0 1 12 18"/></svg>`,
            seats: [
                { id: 'badminton-A', name: '배드민턴 A 코트', reservedBy: null },
                { id: 'badminton-B', name: '배드민턴 B 코트', reservedBy: null },
                { id: 'badminton-C', name: '배드민턴 C 코트', reservedBy: null },
                { id: 'pingpong-A', name: '탁구대 1호기', reservedBy: null },
                { id: 'pingpong-B', name: '탁구대 2호기', reservedBy: null },
                { id: 'basketball-half', name: '농구 하프코트', reservedBy: null }
            ],
            layoutClass: 'seat-grid-gym',
            extraLabel: '사용 예정 스포츠 장비',
            extraPlaceholder: '예: 라켓 2개 지참 배드민턴 연습'
        }
    }
};

// Seed Mock Booking Generation
// Generate realistic high school student bookings if localStorage is empty
function seedMockReservations() {
    const mockNames = ['김준우', '이서연', '박도현', '최지우', '정민재', '윤서하', '한지호', '강다은', '조예준', '신유나'];
    const purposes = {
        club: ['동아리 수행평가 준비', '학생회 주간 회의', '과학탐구 주제 토론'],
        music: ['피아노 실기 연습', '기타 독학 코드 튜닝', '밴드 보컬 보컬 연습'],
        computer: ['코딩 자율 학습', '수행평가 보고서 작성', '포토샵 디자인 실습'],
        gym: ['점심 배드민턴 한판', '친선 탁구 복식 경기', '자유 농구 레이업 슛']
    };

    const slots = ['lunch', 'after-school'];
    
    // Seed 30-40% occupancy randomly
    slots.forEach(slot => {
        Object.keys(appState.spaces).forEach(spaceId => {
            const space = appState.spaces[spaceId];
            space.seats.forEach(seat => {
                // 35% chance to be occupied by a mock student
                if (Math.random() < 0.35) {
                    const grade = Math.floor(Math.random() * 3) + 1;
                    const classNum = Math.floor(Math.random() * 10) + 1;
                    const num = Math.floor(Math.random() * 30) + 1;
                    const name = mockNames[Math.floor(Math.random() * mockNames.length)];
                    const list = purposes[spaceId];
                    const purpose = list[Math.floor(Math.random() * list.length)];

                    seat.reservedBy = {
                        grade,
                        classNum,
                        number: num,
                        name,
                        purpose,
                        mock: true // mark as bot/mock booking
                    };
                }
            });
        });
    });
}

// Load and Save to LocalStorage
function initDatabase() {
    const stored = localStorage.getItem('hanbit_space_reservations_v2');
    if (stored) {
        try {
            const parsed = JSON.parse(stored);
            // Sync current spaces reservation data
            Object.keys(appState.spaces).forEach(spaceId => {
                if (parsed[spaceId]) {
                    appState.spaces[spaceId] = parsed[spaceId];
                }
            });
        } catch (e) {
            console.error('LocalStorage load error, reseeding...', e);
            seedMockReservations();
            saveToStorage();
        }
    } else {
        seedMockReservations();
        saveToStorage();
    }
}

function saveToStorage() {
    localStorage.setItem('hanbit_space_reservations_v2', JSON.stringify(appState.spaces));
}

// Global UI Init and Clock
function updateClock() {
    const clockEl = document.getElementById('live-clock');
    if (clockEl) {
        const now = new Date();
        const hrs = String(now.getHours()).padStart(2, '0');
        const mins = String(now.getMinutes()).padStart(2, '0');
        const secs = String(now.getSeconds()).padStart(2, '0');
        clockEl.textContent = `${hrs}:${mins}:${secs}`;
    }
}
setInterval(updateClock, 1000);
updateClock();

// UI Screen View Toggler
function showSection(sectionId) {
    const dashboardGrid = document.getElementById('spaces-grid');
    const workspaceSec = document.getElementById('reservation-workspace');
    const myBookingsSec = document.getElementById('my-bookings-section');
    
    // Reset view visibility
    dashboardGrid.style.display = 'none';
    workspaceSec.style.display = 'none';
    myBookingsSec.style.display = 'none';

    // Reset active nav item style
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));

    if (sectionId === 'dashboard') {
        dashboardGrid.style.display = 'grid';
        document.getElementById('nav-dashboard').classList.add('active');
        appState.selectedSpaceId = null;
        appState.selectedSeatId = null;
        renderSpaceCards();
    } else if (sectionId === 'workspace') {
        workspaceSec.style.display = 'flex';
        // Active workspace belongs to dashboard tab conceptually
        document.getElementById('nav-dashboard').classList.add('active');
    } else if (sectionId === 'bookings') {
        myBookingsSec.style.display = 'flex';
        document.getElementById('nav-my-bookings').classList.add('active');
        renderMyBookings();
    }
}

// Toast Notification Engine
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Accent Icon
    let icon = '';
    if (type === 'success') {
        icon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
    } else if (type === 'error') {
        icon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
    } else {
        icon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
    }

    toast.innerHTML = `${icon}<span>${message}</span>`;
    container.appendChild(toast);

    // Fade out and remove
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ----------------------------------------------------
// CARD RENDERER: Space Status Cards
// ----------------------------------------------------
function renderSpaceCards() {
    const grid = document.getElementById('spaces-grid');
    if (!grid) return;

    grid.innerHTML = '';
    
    Object.keys(appState.spaces).forEach(spaceId => {
        const space = appState.spaces[spaceId];
        
        // Count remaining spaces
        const total = space.seats.length;
        const occupiedCount = space.seats.filter(s => s.reservedBy !== null).length;
        const available = total - occupiedCount;
        
        // Badge text and color class
        let badgeText = '예약 가능';
        let badgeClass = 'available';
        
        if (available === 0) {
            badgeText = '예약 마감';
            badgeClass = 'full';
        } else if (available <= total * 0.3) {
            badgeText = '매진 임박';
            badgeClass = 'warning';
        }

        const card = document.createElement('div');
        card.className = 'space-card';
        card.style.setProperty('--accent-color', space.accent);
        card.style.setProperty('--accent-glow', space.accentGlow);
        
        card.innerHTML = `
            <div class="card-top">
                <div class="space-icon-wrapper">
                    ${space.icon}
                </div>
                <span class="status-badge ${badgeClass}">${badgeText}</span>
            </div>
            <div class="card-mid">
                <h3>${space.name}</h3>
                <p>${space.desc}</p>
            </div>
            <div class="card-bottom">
                <div class="seat-status-mini">
                    <span>남은 자리</span>
                    <strong><span>${available}</span> / ${total}석</strong>
                </div>
                <button class="enter-btn" onclick="openReservationWorkspace('${spaceId}')">
                    <span>예약하기</span>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// ----------------------------------------------------
// WORKSPACE RENDERER: Interactive Seating Maps
// ----------------------------------------------------
function openReservationWorkspace(spaceId) {
    appState.selectedSpaceId = spaceId;
    appState.selectedSeatId = null;
    
    const space = appState.spaces[spaceId];
    
    // Header labels
    document.getElementById('current-workspace-name').textContent = `${space.name} 예약 현황`;
    const slotText = appState.selectedSlot === 'lunch' ? '점심시간 (12:30 - 13:30)' : '하교 후 (16:30 - 18:00)';
    document.getElementById('current-workspace-time').textContent = slotText;
    
    // Set custom visual screen label based on room type
    const screenLabel = document.getElementById('workspace-screen-label');
    if (spaceId === 'computer') {
        screenLabel.textContent = '🖥️ 메인 칠판 및 교사 교탁 단상';
        screenLabel.style.display = 'block';
    } else if (spaceId === 'music') {
        screenLabel.textContent = '🎹 피아노 연주 및 지휘 무대';
        screenLabel.style.display = 'block';
    } else if (spaceId === 'gym') {
        screenLabel.textContent = '🏆 체육관 강당 무대 방향';
        screenLabel.style.display = 'block';
    } else {
        screenLabel.style.display = 'none'; // hide screen line for club room
    }

    // Dynamic Extra Form Options
    document.getElementById('extra-option-label').textContent = space.extraLabel;
    document.getElementById('student-purpose').placeholder = space.extraPlaceholder;

    // Reset Form Input elements
    document.getElementById('reservation-form').reset();
    updateSelectedSeatIndicator();
    
    // Draw seat grids
    renderWorkspaceGrid();
    showSection('workspace');
}

function renderWorkspaceGrid() {
    const gridContainer = document.getElementById('seat-map-grid');
    if (!gridContainer) return;

    const space = appState.spaces[appState.selectedSpaceId];
    
    // Clean and apply space-specific grid styling class
    gridContainer.className = `seat-map-grid ${space.layoutClass}`;
    gridContainer.innerHTML = '';

    space.seats.forEach(seat => {
        const item = document.createElement('div');
        item.className = 'seat-unit';
        if (seat.reservedBy !== null) {
            item.classList.add('occupied');
        }
        if (appState.selectedSeatId === seat.id) {
            item.classList.add('selected');
        }

        // Build customized interior visuals inside each card unit
        let innerIcon = space.icon; // Default room icon
        let descLabel = seat.name;

        // Custom visuals for gyms, tables or computer units
        if (appState.selectedSpaceId === 'gym') {
            innerIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8M12 2v20"/></svg>`;
        } else if (appState.selectedSpaceId === 'club') {
            innerIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="12" y1="8" x2="12" y2="16"/></svg>`;
        }

        item.innerHTML = `
            <span class="seat-num">${seat.name}</span>
            ${innerIcon}
            ${seat.reservedBy ? `<span class="gym-court-badge" style="font-size:0.65rem; color:var(--occupied); font-weight:700; margin-top:3px;">${seat.reservedBy.name}</span>` : ''}
        `;

        item.addEventListener('click', () => {
            if (seat.reservedBy !== null) {
                // Occupied seat clicked
                showToast(`${seat.name} 좌석은 이미 ${seat.reservedBy.name} 학생이 사용 중입니다.`, 'error');
                return;
            }
            
            // Toggle select state
            if (appState.selectedSeatId === seat.id) {
                appState.selectedSeatId = null;
            } else {
                appState.selectedSeatId = seat.id;
            }

            // Redraw grid to reflect classes and select form indicators
            renderWorkspaceGrid();
            updateSelectedSeatIndicator();
        });

        gridContainer.appendChild(item);
    });
}

function updateSelectedSeatIndicator() {
    const indicator = document.getElementById('selected-seat-indicator');
    const submitBtn = document.getElementById('confirm-booking-btn');
    
    if (appState.selectedSeatId) {
        const space = appState.spaces[appState.selectedSpaceId];
        const seat = space.seats.find(s => s.id === appState.selectedSeatId);
        indicator.textContent = seat.name;
        submitBtn.disabled = false;
    } else {
        indicator.textContent = '좌석을 선택하세요';
        submitBtn.disabled = true;
    }
}

// ----------------------------------------------------
// BOOKING CREATION AND VALIDATION
// ----------------------------------------------------
function handleBookingSubmission() {
    if (!appState.selectedSpaceId || !appState.selectedSeatId) {
        showToast('먼저 좌석 또는 자리를 선택해야 합니다.', 'error');
        return;
    }

    const grade = document.getElementById('student-grade').value;
    const classNum = document.getElementById('student-class').value;
    const number = document.getElementById('student-number').value;
    const name = document.getElementById('student-name').value.trim();
    const purpose = document.getElementById('student-purpose').value.trim();

    // Basic Input Validation
    if (!grade || !classNum || !number || !name || !purpose) {
        showToast('모든 양식 항목을 올바르게 채워주세요.', 'error');
        return;
    }

    // High School Booking Rule Validation
    // Rule: Students can only reserve ONE spot total per time slot!
    let duplicateBooking = false;
    Object.keys(appState.spaces).forEach(spaceId => {
        const space = appState.spaces[spaceId];
        space.seats.forEach(seat => {
            if (seat.reservedBy && 
                !seat.reservedBy.mock && // skip check for simulated records
                seat.reservedBy.grade == grade && 
                seat.reservedBy.classNum == classNum && 
                seat.reservedBy.number == number && 
                seat.reservedBy.name === name) {
                duplicateBooking = true;
            }
        });
    });

    if (duplicateBooking) {
        showToast(`${grade}학년 ${classNum}반 ${number}번 ${name} 학생은 이미 이번 시간대 예약 티켓이 존재합니다. 중복 예약은 불가합니다.`, 'error');
        return;
    }

    // Save reservation
    const space = appState.spaces[appState.selectedSpaceId];
    const seat = space.seats.find(s => s.id === appState.selectedSeatId);
    
    seat.reservedBy = {
        grade: parseInt(grade),
        classNum: parseInt(classNum),
        number: parseInt(number),
        name: name,
        purpose: purpose,
        mock: false,
        timestamp: new Date().toISOString(),
        spaceName: space.name,
        spaceId: space.id,
        seatName: seat.name,
        timeSlot: appState.selectedSlot
    };

    saveToStorage();
    showToast(`${space.name} - ${seat.name} 자리가 정상 예약 완료되었습니다!`, 'success');
    
    // Sync booking badges
    updateMyBookingsCountBadge();
    
    // Automatically close workspace and return to dashboard
    showSection('dashboard');
}

// ----------------------------------------------------
// TICKET RENDERER: My Reservations
// ----------------------------------------------------
function renderMyBookings() {
    const grid = document.getElementById('tickets-grid');
    if (!grid) return;

    grid.innerHTML = '';
    
    // Collate all client reservations
    let myReservations = [];
    Object.keys(appState.spaces).forEach(spaceId => {
        const space = appState.spaces[spaceId];
        space.seats.forEach(seat => {
            if (seat.reservedBy && !seat.reservedBy.mock) { // Only fetch user booking (not seed bot ones)
                myReservations.push({
                    seatId: seat.id,
                    spaceId: spaceId,
                    ...seat.reservedBy
                });
            }
        });
    });

    if (myReservations.length === 0) {
        grid.innerHTML = `
            <div class="empty-tickets-notice">
                <span>🎫</span>
                <h4>예약된 티켓이 없습니다</h4>
                <p>현황판에서 점심시간 및 하교 후 비어 있는 공간을 선택해 예약을 추가하세요.</p>
            </div>
        `;
        return;
    }

    myReservations.forEach(ticket => {
        const space = appState.spaces[ticket.spaceId];
        const ticketCard = document.createElement('div');
        ticketCard.className = 'ticket';
        
        // Define space theme color styling matching space
        ticketCard.style.setProperty('--ticket-accent', space.accent);
        ticketCard.style.setProperty('--ticket-glow', space.accentGlow);

        const slotLabel = ticket.timeSlot === 'lunch' ? '점심시간' : '하교 후';
        const formattedTime = ticket.timeSlot === 'lunch' ? '12:30 - 13:30' : '16:30 - 18:00';
        
        // Formatted code
        const codeNum = `${ticket.spaceId.toUpperCase()}-${ticket.grade}${ticket.classNum}${String(ticket.number).padStart(2, '0')}`;

        ticketCard.innerHTML = `
            <div class="ticket-main">
                <div class="ticket-header">
                    <div class="title">${ticket.spaceName}</div>
                    <span class="time-slot">${slotLabel}</span>
                </div>
                <div class="ticket-details">
                    <div class="ticket-info">
                        <span>이용 일시</span>
                        <strong>오늘 (${formattedTime})</strong>
                    </div>
                    <div class="ticket-info">
                        <span>지정 자리</span>
                        <strong class="seat-highlight">${ticket.seatName}</strong>
                    </div>
                </div>
                <div class="ticket-footer">
                    <div class="student-card-info">${ticket.grade}학년 ${ticket.classNum}반 ${ticket.name}</div>
                    <button class="cancel-ticket-btn" onclick="cancelReservation('${ticket.spaceId}', '${ticket.seatId}')">예약 취소</button>
                </div>
            </div>
            <div class="ticket-stub">
                <div class="barcode-wrapper">
                    <div class="sim-barcode">
                        <div class="w-1"></div>
                        <div class="w-3"></div>
                        <div class="w-2"></div>
                        <div class="w-1"></div>
                        <div class="w-2 hide"></div>
                        <div class="w-3"></div>
                        <div class="w-1"></div>
                        <div class="w-2"></div>
                        <div class="w-1"></div>
                    </div>
                    <span class="barcode-num">${codeNum}</span>
                </div>
            </div>
        `;
        grid.appendChild(ticketCard);
    });
}

function cancelReservation(spaceId, seatId) {
    if (!confirm('정말로 이 공간 예약을 취소하시겠습니까?')) return;

    const space = appState.spaces[spaceId];
    if (space) {
        const seat = space.seats.find(s => s.id === seatId);
        if (seat) {
            const userName = seat.reservedBy.name;
            seat.reservedBy = null;
            saveToStorage();
            
            showToast(`${userName} 학생의 ${space.name} 예약 티켓이 성공적으로 취소되었습니다.`, 'info');
            
            // Sync dashboard & ticket layouts
            updateMyBookingsCountBadge();
            renderMyBookings();
        }
    }
}

// Side Booking Count badge synchronizer
function updateMyBookingsCountBadge() {
    const badge = document.getElementById('my-bookings-count');
    if (!badge) return;

    let count = 0;
    Object.keys(appState.spaces).forEach(spaceId => {
        appState.spaces[spaceId].seats.forEach(s => {
            if (s.reservedBy && !s.reservedBy.mock) {
                count++;
            }
        });
    });

    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-block' : 'none';
}

// ----------------------------------------------------
// SYSTEM BOOTSTRAP AND EVENT BINDINGS
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial Data Setup
    initDatabase();
    updateMyBookingsCountBadge();

    // 2. Initial rendering
    renderSpaceCards();

    // 3. Tab Nav Links
    document.getElementById('nav-dashboard').addEventListener('click', () => showSection('dashboard'));
    document.getElementById('nav-my-bookings').addEventListener('click', () => showSection('bookings'));

    // 4. Back button inside visual workspace
    document.getElementById('close-workspace-btn').addEventListener('click', () => showSection('dashboard'));

    // 5. Dual Time Slot Button Toggles
    const slotLunch = document.getElementById('slot-lunch');
    const slotAfter = document.getElementById('slot-after');

    function selectTimeSlot(slot) {
        if (appState.selectedSlot === slot) return;
        appState.selectedSlot = slot;

        if (slot === 'lunch') {
            slotLunch.classList.add('active');
            slotAfter.classList.remove('active');
        } else {
            slotLunch.classList.remove('active');
            slotAfter.classList.add('active');
        }

        // Show feedback and redraw active viewports
        showToast(`${slot === 'lunch' ? '점심시간' : '하교 후'} 예약 상태를 조회합니다.`, 'info');
        
        // If workspace is active, redraw it. Otherwise, redraw dashboard
        if (appState.selectedSpaceId) {
            openReservationWorkspace(appState.selectedSpaceId);
        } else {
            renderSpaceCards();
        }
    }

    slotLunch.addEventListener('click', () => selectTimeSlot('lunch'));
    slotAfter.addEventListener('click', () => selectTimeSlot('after-school'));

    // 6. Form Submission Link
    document.getElementById('confirm-booking-btn').addEventListener('click', handleBookingSubmission);
});
