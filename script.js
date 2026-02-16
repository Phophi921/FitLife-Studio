// ============================================
// DATA STORE
// ============================================
let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(sessionStorage.getItem('currentUser')) || null;
let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
let notifications = JSON.parse(localStorage.getItem('notifications')) || [];
let earlyBirdRegistrations = JSON.parse(localStorage.getItem('earlyBird')) || [];

// Demo user for testing
if (users.length === 0) {
    users.push({
        id: 1,
        name: 'Thabo Nkosi',
        email: 'thabo@example.co.za',
        password: 'password123',
        membershipType: 'premium',
        membershipActive: true,
        joinDate: new Date().toISOString()
    });
    localStorage.setItem('users', JSON.stringify(users));
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('FitLife SA Loading...');
    loadClasses();
    loadMembershipPlans();
    loadSchedule();
    initializeEventListeners();
    updateUIForLoggedInUser();
    checkMobileDevice();
    loadScheduleView();
});

// ============================================
// MOBILE FUNCTIONS
// ============================================
function checkMobileDevice() {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
        document.body.classList.add('mobile-device');
        fixViewportHeight();
    }
}

function fixViewportHeight() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
    
    window.addEventListener('resize', () => {
        let vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    });
}

// ============================================
// MENU FUNCTIONS (Clickable)
// ============================================
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.querySelector('.hamburger i');
    
    navMenu.classList.toggle('active');
    
    if (navMenu.classList.contains('active')) {
        hamburger.classList.remove('fa-bars');
        hamburger.classList.add('fa-times');
        document.body.style.overflow = 'hidden';
        
        // Create overlay if not exists
        if (!document.querySelector('.menu-overlay')) {
            const overlay = document.createElement('div');
            overlay.className = 'menu-overlay active';
            overlay.onclick = closeMenu;
            document.body.appendChild(overlay);
        }
    } else {
        hamburger.classList.add('fa-bars');
        hamburger.classList.remove('fa-times');
        document.body.style.overflow = '';
        
        const overlay = document.querySelector('.menu-overlay');
        if (overlay) overlay.remove();
    }
}

function closeMenu() {
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.querySelector('.hamburger i');
    
    navMenu.classList.remove('active');
    if (hamburger) {
        hamburger.classList.add('fa-bars');
        hamburger.classList.remove('fa-times');
    }
    
    const overlay = document.querySelector('.menu-overlay');
    if (overlay) overlay.remove();
    document.body.style.overflow = '';
}

// ============================================
// LOAD CLASSES WITH DETAILED INFORMATION
// ============================================
function loadClasses() {
    const classGrid = document.getElementById('classGrid');
    if (!classGrid) return;
    
    const classes = [
        {
            id: 1,
            category: 'yoga',
            badge: 'Popular',
            image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=600',
            level: 'Beginner Friendly',
            title: 'Hatha Yoga',
            description: 'Traditional yoga focusing on basic postures and breathing techniques. Perfect for beginners looking to improve flexibility and reduce stress.',
            duration: '60 min',
            intensity: 'Low',
            intensityLevel: 1,
            calories: '180-250',
            instructor: 'Sarah van der Merwe',
            instructorImg: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Certified Yoga Instructor with 10+ years experience',
            price: '250',
            maxStudents: 15,
            nextClass: 'Today 09:00',
            equipment: 'Yoga mat, comfortable clothes',
            benefits: ['Improve flexibility', 'Reduce stress', 'Better posture', 'Mindfulness']
        },
        {
            id: 2,
            category: 'yoga',
            badge: 'New',
            image: 'https://images.pexels.com/photos/4056535/pexels-photo-4056535.jpeg?auto=compress&cs=tinysrgb&w=600',
            level: 'Intermediate',
            title: 'Vinyasa Flow',
            description: 'Dynamic flow connecting breath with movement. Build strength, flexibility, and cardiovascular endurance.',
            duration: '55 min',
            intensity: 'Medium',
            intensityLevel: 2,
            calories: '300-400',
            instructor: 'Michael Chen',
            instructorImg: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Vinyasa Flow specialist, trained in India',
            price: '280',
            maxStudents: 12,
            nextClass: 'Today 10:30',
            equipment: 'Yoga mat, towel, water',
            benefits: ['Build strength', 'Improve balance', 'Increase stamina', 'Mental focus']
        },
        {
            id: 3,
            category: 'yoga',
            badge: '',
            image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=600',
            level: 'All Levels',
            title: 'Hot Yoga',
            description: 'Yoga practiced in a heated room to promote detoxification and deeper stretching. Great for flexibility and weight loss.',
            duration: '75 min',
            intensity: 'High',
            intensityLevel: 3,
            calories: '450-600',
            instructor: 'Emma Botha',
            instructorImg: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Hot Yoga specialist, certified in Bikram method',
            price: '320',
            maxStudents: 10,
            nextClass: 'Today 18:00',
            equipment: 'Yoga mat, large towel, water bottle',
            benefits: ['Detoxification', 'Deep stretching', 'Weight loss', 'Improved circulation']
        },
        {
            id: 4,
            category: 'cardio',
            badge: 'Most Booked',
            image: 'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=600',
            level: 'Intermediate',
            title: 'HIIT Training',
            description: 'High-intensity interval training for maximum calorie burn and cardiovascular fitness. Fast results in less time.',
            duration: '45 min',
            intensity: 'High',
            intensityLevel: 3,
            calories: '500-700',
            instructor: 'Thabo Nkosi',
            instructorImg: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Certified Personal Trainer, HIIT specialist',
            price: '290',
            maxStudents: 12,
            nextClass: 'Today 06:00',
            equipment: 'Trainers, towel, water, mat',
            benefits: ['Max calorie burn', 'Improve endurance', 'Boost metabolism', 'Afterburn effect']
        },
        {
            id: 5,
            category: 'cardio',
            badge: '',
            image: 'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=600',
            level: 'All Levels',
            title: 'Spin Class',
            description: 'High-energy indoor cycling with motivating music and varying terrain simulations. Low impact, high reward.',
            duration: '50 min',
            intensity: 'High',
            intensityLevel: 3,
            calories: '450-650',
            instructor: 'Johan Pretorius',
            instructorImg: 'https://images.pexels.com/photos/3785083/pexels-photo-3785083.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Cycling enthusiast, certified Spin instructor',
            price: '260',
            maxStudents: 20,
            nextClass: 'Today 07:30',
            equipment: 'Cycling shoes, towel, water',
            benefits: ['Low impact cardio', 'Leg strength', 'Endurance', 'Calorie burn']
        },
        {
            id: 6,
            category: 'strength',
            badge: '',
            image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600',
            level: 'Beginner Friendly',
            title: 'Body Pump',
            description: 'Full-body strength workout using barbells and weights to tone and sculpt muscles. Great for building lean muscle.',
            duration: '55 min',
            intensity: 'Medium',
            intensityLevel: 2,
            calories: '350-500',
            instructor: 'David Wilson',
            instructorImg: 'https://images.pexels.com/photos/3785084/pexels-photo-3785084.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Strength training specialist, 8 years experience',
            price: '270',
            maxStudents: 15,
            nextClass: 'Today 12:00',
            equipment: 'Barbell, weights, mat, towel',
            benefits: ['Build lean muscle', 'Increase strength', 'Bone density', 'Tone body']
        },
        {
            id: 7,
            category: 'strength',
            badge: 'Trainer Pick',
            image: 'https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=600',
            level: 'Advanced',
            title: 'CrossFit',
            description: 'Intense functional fitness workouts that combine weightlifting, cardio, and gymnastics. For experienced athletes.',
            duration: '60 min',
            intensity: 'High',
            intensityLevel: 3,
            calories: '550-800',
            instructor: 'Andre Du Plessis',
            instructorImg: 'https://images.pexels.com/photos/3785087/pexels-photo-3785087.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'CrossFit Level 2 Trainer, competitive athlete',
            price: '350',
            maxStudents: 10,
            nextClass: 'Today 17:00',
            equipment: 'Trainers, towel, water, gloves',
            benefits: ['Full body workout', 'Build strength', 'Improve agility', 'Community']
        },
        {
            id: 8,
            category: 'dance',
            badge: '',
            image: 'https://images.pexels.com/photos/2887714/pexels-photo-2887714.jpeg?auto=compress&cs=tinysrgb&w=600',
            level: 'All Levels',
            title: 'Zumba',
            description: 'Fun dance workout combining Latin and African music with easy-to-follow moves. Great for cardio and mood.',
            duration: '60 min',
            intensity: 'Medium',
            intensityLevel: 2,
            calories: '400-550',
            instructor: 'Maria Souza',
            instructorImg: 'https://images.pexels.com/photos/3785085/pexels-photo-3785085.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Zumba instructor, dance fitness specialist',
            price: '240',
            maxStudents: 20,
            nextClass: 'Today 10:30',
            equipment: 'Trainers, towel, water',
            benefits: ['Fun cardio', 'Improve coordination', 'Mood booster', 'Social']
        },
        {
            id: 9,
            category: 'strength',
            badge: '',
            image: 'https://images.pexels.com/photos/260447/pexels-photo-260447.jpeg?auto=compress&cs=tinysrgb&w=600',
            level: 'Intermediate',
            title: 'Boxing Fitness',
            description: 'Learn boxing techniques while getting a full-body workout. Great for stress relief and self-defense.',
            duration: '60 min',
            intensity: 'High',
            intensityLevel: 3,
            calories: '500-700',
            instructor: 'Sipho Dlamini',
            instructorImg: 'https://images.pexels.com/photos/3785086/pexels-photo-3785086.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Former pro boxer, certified fitness trainer',
            price: '310',
            maxStudents: 12,
            nextClass: 'Today 18:30',
            equipment: 'Boxing gloves, wraps, towel',
            benefits: ['Stress relief', 'Self-defense', 'Upper body strength', 'Agility']
        }
    ];
    
    classGrid.innerHTML = classes.map(cls => `
        <div class="class-card" data-category="${cls.category}" onclick="showClassDetails(${cls.id})">
            ${cls.badge ? `<div class="class-badge">${cls.badge}</div>` : ''}
            <div class="class-image">
                <img src="${cls.image}" alt="${cls.title}" loading="lazy">
                <span class="class-level">${cls.level}</span>
            </div>
            <div class="class-content">
                <h3>${cls.title}</h3>
                <p class="class-description">${cls.description.substring(0, 80)}...</p>
                <div class="class-meta">
                    <span><i class="far fa-clock"></i> ${cls.duration}</span>
                    <span><i class="fas fa-fire"></i> ${cls.calories} cal</span>
                    <span><i class="fas fa-chart-line intensity-${cls.intensityLevel}"></i> ${cls.intensity}</span>
                </div>
                <div class="class-instructor">
                    <img src="${cls.instructorImg}" alt="${cls.instructor}">
                    <span>with ${cls.instructor}</span>
                </div>
                <div class="class-footer">
                    <span class="class-price">R${cls.price} <small>/class</small></span>
                    <button class="btn-class" onclick="event.stopPropagation(); bookClass('${cls.title}')">Book Now →</button>
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================
// SHOW CLASS DETAILS MODAL
// ============================================
function showClassDetails(classId) {
    const classes = {
        1: {
            title: 'Hatha Yoga',
            image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructor: 'Sarah van der Merwe',
            instructorImg: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Certified Yoga Instructor with 10+ years experience. Specializes in Hatha and Restorative Yoga.',
            description: 'Traditional yoga focusing on basic postures and breathing techniques. Perfect for beginners looking to improve flexibility and reduce stress.',
            duration: '60 min',
            intensity: 'Low',
            calories: '180-250',
            price: 'R250',
            level: 'Beginner Friendly',
            maxStudents: 15,
            equipment: 'Yoga mat, comfortable clothes, water bottle',
            benefits: ['Improve flexibility', 'Reduce stress', 'Better posture', 'Mindfulness', 'Better sleep'],
            schedule: ['Mon 09:00', 'Wed 09:00', 'Fri 08:00']
        },
        2: {
            title: 'Vinyasa Flow',
            image: 'https://images.pexels.com/photos/4056535/pexels-photo-4056535.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructor: 'Michael Chen',
            instructorImg: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Vinyasa Flow specialist, trained in India. Focuses on breath-synchronized movement.',
            description: 'Dynamic flow connecting breath with movement. Build strength, flexibility, and cardiovascular endurance.',
            duration: '55 min',
            intensity: 'Medium',
            calories: '300-400',
            price: 'R280',
            level: 'Intermediate',
            maxStudents: 12,
            equipment: 'Yoga mat, towel, water',
            benefits: ['Build strength', 'Improve balance', 'Increase stamina', 'Mental focus', 'Stress relief'],
            schedule: ['Mon 07:30', 'Tue 08:00', 'Thu 08:00']
        },
        3: {
            title: 'Hot Yoga',
            image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructor: 'Emma Botha',
            instructorImg: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Hot Yoga specialist, certified in Bikram method. Expert in heat-based practice.',
            description: 'Yoga practiced in a heated room to promote detoxification and deeper stretching. Great for flexibility and weight loss.',
            duration: '75 min',
            intensity: 'High',
            calories: '450-600',
            price: 'R320',
            level: 'All Levels',
            maxStudents: 10,
            equipment: 'Yoga mat, large towel, water bottle (1L minimum)',
            benefits: ['Detoxification', 'Deep stretching', 'Weight loss', 'Improved circulation', 'Skin health'],
            schedule: ['Tue 09:30', 'Thu 18:00', 'Sat 10:00']
        },
        4: {
            title: 'HIIT Training',
            image: 'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructor: 'Thabo Nkosi',
            instructorImg: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Certified Personal Trainer, HIIT specialist. Former athlete with 8 years coaching experience.',
            description: 'High-intensity interval training for maximum calorie burn and cardiovascular fitness. Fast results in less time.',
            duration: '45 min',
            intensity: 'High',
            calories: '500-700',
            price: 'R290',
            level: 'Intermediate',
            maxStudents: 12,
            equipment: 'Trainers, towel, water, mat',
            benefits: ['Max calorie burn', 'Improve endurance', 'Boost metabolism', 'Afterburn effect', 'Time efficient'],
            schedule: ['Mon 06:00', 'Wed 17:30', 'Fri 06:00']
        },
        5: {
            title: 'Spin Class',
            image: 'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructor: 'Johan Pretorius',
            instructorImg: 'https://images.pexels.com/photos/3785083/pexels-photo-3785083.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Cycling enthusiast, certified Spin instructor. Creates motivating music-based workouts.',
            description: 'High-energy indoor cycling with motivating music and varying terrain simulations. Low impact, high reward.',
            duration: '50 min',
            intensity: 'High',
            calories: '450-650',
            price: 'R260',
            level: 'All Levels',
            maxStudents: 20,
            equipment: 'Cycling shoes, towel, water',
            benefits: ['Low impact cardio', 'Leg strength', 'Endurance', 'Calorie burn', 'Fun atmosphere'],
            schedule: ['Tue 11:00', 'Wed 06:00', 'Thu 17:00']
        },
        6: {
            title: 'Body Pump',
            image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructor: 'David Wilson',
            instructorImg: 'https://images.pexels.com/photos/3785084/pexels-photo-3785084.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Strength training specialist, 8 years experience. Les Mills certified instructor.',
            description: 'Full-body strength workout using barbells and weights to tone and sculpt muscles. Great for building lean muscle.',
            duration: '55 min',
            intensity: 'Medium',
            calories: '350-500',
            price: 'R270',
            level: 'Beginner Friendly',
            maxStudents: 15,
            equipment: 'Barbell, weights, mat, towel',
            benefits: ['Build lean muscle', 'Increase strength', 'Bone density', 'Tone body', 'Improve posture'],
            schedule: ['Mon 17:30', 'Wed 12:00', 'Fri 09:30']
        },
        7: {
            title: 'CrossFit',
            image: 'https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructor: 'Andre Du Plessis',
            instructorImg: 'https://images.pexels.com/photos/3785087/pexels-photo-3785087.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'CrossFit Level 2 Trainer, competitive athlete. Specializes in functional fitness.',
            description: 'Intense functional fitness workouts that combine weightlifting, cardio, and gymnastics. For experienced athletes.',
            duration: '60 min',
            intensity: 'High',
            calories: '550-800',
            price: 'R350',
            level: 'Advanced',
            maxStudents: 10,
            equipment: 'Trainers, towel, water, gloves',
            benefits: ['Full body workout', 'Build strength', 'Improve agility', 'Community', 'Mental toughness'],
            schedule: ['Tue 06:00', 'Thu 18:00', 'Sat 08:00']
        },
        8: {
            title: 'Zumba',
            image: 'https://images.pexels.com/photos/2887714/pexels-photo-2887714.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructor: 'Maria Souza',
            instructorImg: 'https://images.pexels.com/photos/3785085/pexels-photo-3785085.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Zumba instructor, dance fitness specialist. Brings energy and fun to every class.',
            description: 'Fun dance workout combining Latin and African music with easy-to-follow moves. Great for cardio and mood.',
            duration: '60 min',
            intensity: 'Medium',
            calories: '400-550',
            price: 'R240',
            level: 'All Levels',
            maxStudents: 20,
            equipment: 'Trainers, towel, water',
            benefits: ['Fun cardio', 'Improve coordination', 'Mood booster', 'Social', 'Stress relief'],
            schedule: ['Mon 10:30', 'Wed 09:00', 'Fri 17:00']
        },
        9: {
            title: 'Boxing Fitness',
            image: 'https://images.pexels.com/photos/260447/pexels-photo-260447.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructor: 'Sipho Dlamini',
            instructorImg: 'https://images.pexels.com/photos/3785086/pexels-photo-3785086.jpeg?auto=compress&cs=tinysrgb&w=600',
            instructorBio: 'Former pro boxer, certified fitness trainer. Teaches proper technique with safety focus.',
            description: 'Learn boxing techniques while getting a full-body workout. Great for stress relief and self-defense.',
            duration: '60 min',
            intensity: 'High',
            calories: '500-700',
            price: 'R310',
            level: 'Intermediate',
            maxStudents: 12,
            equipment: 'Boxing gloves, wraps, towel',
            benefits: ['Stress relief', 'Self-defense', 'Upper body strength', 'Agility', 'Confidence'],
            schedule: ['Mon 18:30', 'Wed 09:30', 'Fri 16:00']
        }
    };
    
    const cls = classes[classId];
    if (!cls) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-content class-details-modal">
            <span class="close" onclick="this.closest('.modal').remove()">&times;</span>
            <div class="class-details">
                <img src="${cls.image}" alt="${cls.title}" class="details-image">
                <h2>${cls.title}</h2>
                
                <div class="instructor-section">
                    <img src="${cls.instructorImg}" alt="${cls.instructor}" class="instructor-detail-img">
                    <div>
                        <h4>${cls.instructor}</h4>
                        <p>${cls.instructorBio}</p>
                    </div>
                </div>
                
                <div class="details-grid">
                    <div class="detail-item">
                        <i class="fas fa-clock"></i>
                        <span>${cls.duration}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-fire"></i>
                        <span>${cls.calories} calories</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-signal"></i>
                        <span>${cls.intensity} Intensity</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-users"></i>
                        <span>Max ${cls.maxStudents} students</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-level-up-alt"></i>
                        <span>${cls.level}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-tag"></i>
                        <span>${cls.price}/class</span>
                    </div>
                </div>
                
                <div class="details-description">
                    <h4>About this class</h4>
                    <p>${cls.description}</p>
                </div>
                
                <div class="details-benefits">
                    <h4>Benefits</h4>
                    <div class="benefits-list">
                        ${cls.benefits.map(b => `<span class="benefit-tag">${b}</span>`).join('')}
                    </div>
                </div>
                
                <div class="details-equipment">
                    <h4>What to bring</h4>
                    <p><i class="fas fa-shopping-bag"></i> ${cls.equipment}</p>
                </div>
                
                <div class="details-schedule">
                    <h4>Weekly Schedule</h4>
                    <div class="schedule-times">
                        ${cls.schedule.map(s => `<span class="schedule-tag">${s}</span>`).join('')}
                    </div>
                </div>
                
                <div class="modal-actions">
                    <button class="btn-secondary" onclick="this.closest('.modal').remove()">Close</button>
                    <button class="btn-primary" onclick="bookClass('${cls.title}'); this.closest('.modal').remove()">Book This Class</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

// ============================================
// LOAD MEMBERSHIPS (ZAR)
// ============================================
function loadMembershipPlans() {
    const membershipGrid = document.getElementById('membershipGrid');
    if (!membershipGrid) return;
    
    membershipGrid.innerHTML = `
        <div class="membership-card" onclick="selectMembership('Basic', '599')">
            <div class="membership-icon"><i class="fas fa-dumbbell"></i></div>
            <h3>Basic</h3>
            <div class="membership-price">
                <span class="price" data-monthly="R599" data-yearly="R5,750">R599</span>
                <span class="period" data-monthly="/month" data-yearly="/year">/month</span>
            </div>
            <ul class="membership-features-list">
                <li><i class="fas fa-check"></i> Gym access (6am-10pm)</li>
                <li><i class="fas fa-check"></i> 2 classes/month</li>
                <li><i class="fas fa-check"></i> Locker room access</li>
                <li><i class="fas fa-check"></i> Basic fitness assessment</li>
                <li><i class="fas fa-times"></i> Personal training</li>
                <li><i class="fas fa-times"></i> Guest passes</li>
            </ul>
            <div class="savings-note" data-yearly="Save R1,438 annually" data-monthly=""></div>
            <button class="btn-membership" onclick="event.stopPropagation(); selectMembership('Basic', '599')">Get Started</button>
        </div>
        
        <div class="membership-card featured" onclick="selectMembership('Premium', '899')">
            <div class="membership-badge">Most Popular</div>
            <div class="membership-icon"><i class="fas fa-crown"></i></div>
            <h3>Premium</h3>
            <div class="membership-price">
                <span class="price" data-monthly="R899" data-yearly="R8,630">R899</span>
                <span class="period" data-monthly="/month" data-yearly="/year">/month</span>
            </div>
            <ul class="membership-features-list">
                <li><i class="fas fa-check"></i> 24/7 gym access</li>
                <li><i class="fas fa-check"></i> Unlimited classes</li>
                <li><i class="fas fa-check"></i> Premium locker room</li>
                <li><i class="fas fa-check"></i> 1 PT session/month</li>
                <li><i class="fas fa-check"></i> Nutrition consultation</li>
                <li><i class="fas fa-times"></i> Guest passes</li>
            </ul>
            <div class="savings-note" data-yearly="Save R2,158 annually" data-monthly=""></div>
            <button class="btn-membership" onclick="event.stopPropagation(); selectMembership('Premium', '899')">Get Started</button>
        </div>
        
        <div class="membership-card" onclick="selectMembership('Elite', '1299')">
            <div class="membership-icon"><i class="fas fa-star"></i></div>
            <h3>Elite</h3>
            <div class="membership-price">
                <span class="price" data-monthly="R1,299" data-yearly="R12,470">R1,299</span>
                <span class="period" data-monthly="/month" data-yearly="/year">/month</span>
            </div>
            <ul class="membership-features-list">
                <li><i class="fas fa-check"></i> 24/7 VIP access</li>
                <li><i class="fas fa-check"></i> Priority booking</li>
                <li><i class="fas fa-check"></i> Executive locker room</li>
                <li><i class="fas fa-check"></i> 4 PT sessions/month</li>
                <li><i class="fas fa-check"></i> Monthly massage</li>
                <li><i class="fas fa-check"></i> 2 guest passes/month</li>
            </ul>
            <div class="savings-note" data-yearly="Save R3,118 annually" data-monthly=""></div>
            <button class="btn-membership" onclick="event.stopPropagation(); selectMembership('Elite', '1299')">Get Started</button>
        </div>
    `;
}

// ============================================
// LOAD SCHEDULE WITH FULL FUNCTIONALITY
// ============================================
function loadSchedule() {
    const scheduleContainer = document.getElementById('scheduleContainer');
    if (!scheduleContainer) return;
    
    const schedule = [
        { 
            day: 'monday', 
            name: 'Monday', 
            classes: [
                { time: '06:00', class: 'HIIT Training', intensity: 'high', instructor: 'Thabo', duration: '45', spots: '8/12', booked: 8, total: 12, level: 'Intermediate' },
                { time: '07:30', class: 'Vinyasa Flow', intensity: 'medium', instructor: 'Sarah', duration: '55', spots: '5/15', booked: 5, total: 15, level: 'Intermediate' },
                { time: '09:00', class: 'Mat Pilates', intensity: 'low', instructor: 'Emma', duration: '55', spots: '3/10', booked: 3, total: 10, level: 'Beginner' },
                { time: '10:30', class: 'Zumba', intensity: 'medium', instructor: 'Maria', duration: '60', spots: '12/20', booked: 12, total: 20, level: 'All Levels' },
                { time: '12:00', class: 'Hatha Yoga', intensity: 'low', instructor: 'Sarah', duration: '60', spots: '6/15', booked: 6, total: 15, level: 'Beginner' },
                { time: '17:30', class: 'Body Pump', intensity: 'medium', instructor: 'David', duration: '55', spots: '10/15', booked: 10, total: 15, level: 'Beginner' },
                { time: '18:30', class: 'Boxing Fitness', intensity: 'high', instructor: 'Sipho', duration: '60', spots: '6/12', booked: 6, total: 12, level: 'Intermediate' }
            ]
        },
        { 
            day: 'tuesday', 
            name: 'Tuesday', 
            classes: [
                { time: '06:00', class: 'Bootcamp', intensity: 'high', instructor: 'Thabo', duration: '60', spots: '5/12', booked: 5, total: 12, level: 'Advanced' },
                { time: '08:00', class: 'Hatha Yoga', intensity: 'low', instructor: 'Sarah', duration: '60', spots: '4/12', booked: 4, total: 12, level: 'Beginner' },
                { time: '09:30', class: 'Kettlebell', intensity: 'high', instructor: 'Andre', duration: '50', spots: '7/10', booked: 7, total: 10, level: 'Intermediate' },
                { time: '11:00', class: 'Spin Class', intensity: 'high', instructor: 'Johan', duration: '50', spots: '10/20', booked: 10, total: 20, level: 'All Levels' },
                { time: '12:30', class: 'Vinyasa Flow', intensity: 'medium', instructor: 'Michael', duration: '55', spots: '8/15', booked: 8, total: 15, level: 'Intermediate' },
                { time: '16:30', class: 'Pilates', intensity: 'low', instructor: 'Emma', duration: '55', spots: '6/12', booked: 6, total: 12, level: 'Beginner' },
                { time: '18:00', class: 'CrossFit', intensity: 'high', instructor: 'Andre', duration: '60', spots: '8/12', booked: 8, total: 12, level: 'Advanced' }
            ]
        },
        { 
            day: 'wednesday', 
            name: 'Wednesday', 
            classes: [
                { time: '06:00', class: 'Spin Class', intensity: 'high', instructor: 'Johan', duration: '50', spots: '12/20', booked: 12, total: 20, level: 'All Levels' },
                { time: '07:30', class: 'Vinyasa Flow', intensity: 'medium', instructor: 'Sarah', duration: '55', spots: '8/15', booked: 8, total: 15, level: 'Intermediate' },
                { time: '09:00', class: 'Zumba', intensity: 'medium', instructor: 'Maria', duration: '60', spots: '10/20', booked: 10, total: 20, level: 'All Levels' },
                { time: '09:30', class: 'Boxing Fitness', intensity: 'high', instructor: 'Sipho', duration: '60', spots: '5/12', booked: 5, total: 12, level: 'Intermediate' },
                { time: '12:00', class: 'Body Pump', intensity: 'medium', instructor: 'David', duration: '55', spots: '6/15', booked: 6, total: 15, level: 'Beginner' },
                { time: '17:30', class: 'HIIT Training', intensity: 'high', instructor: 'Thabo', duration: '45', spots: '4/12', booked: 4, total: 12, level: 'Intermediate' },
                { time: '18:30', class: 'Hot Yoga', intensity: 'high', instructor: 'Emma', duration: '75', spots: '5/10', booked: 5, total: 10, level: 'All Levels' }
            ]
        },
        { 
            day: 'thursday', 
            name: 'Thursday', 
            classes: [
                { time: '06:00', class: 'CrossFit', intensity: 'high', instructor: 'Andre', duration: '60', spots: '7/12', booked: 7, total: 12, level: 'Advanced' },
                { time: '08:00', class: 'Hatha Yoga', intensity: 'low', instructor: 'Sarah', duration: '60', spots: '5/12', booked: 5, total: 12, level: 'Beginner' },
                { time: '09:30', class: 'Kettlebell', intensity: 'high', instructor: 'Andre', duration: '50', spots: '5/10', booked: 5, total: 10, level: 'Intermediate' },
                { time: '11:00', class: 'Pilates', intensity: 'low', instructor: 'Emma', duration: '55', spots: '4/10', booked: 4, total: 10, level: 'Beginner' },
                { time: '12:30', class: 'Body Pump', intensity: 'medium', instructor: 'David', duration: '55', spots: '9/15', booked: 9, total: 15, level: 'Beginner' },
                { time: '17:00', class: 'Zumba', intensity: 'medium', instructor: 'Maria', duration: '60', spots: '15/20', booked: 15, total: 20, level: 'All Levels' },
                { time: '18:30', class: 'Vinyasa Flow', intensity: 'medium', instructor: 'Michael', duration: '55', spots: '7/15', booked: 7, total: 15, level: 'Intermediate' }
            ]
        },
        { 
            day: 'friday', 
            name: 'Friday', 
            classes: [
                { time: '06:00', class: 'HIIT Training', intensity: 'high', instructor: 'Thabo', duration: '45', spots: '6/12', booked: 6, total: 12, level: 'Intermediate' },
                { time: '08:00', class: 'Vinyasa Flow', intensity: 'medium', instructor: 'Sarah', duration: '55', spots: '7/15', booked: 7, total: 15, level: 'Intermediate' },
                { time: '09:30', class: 'Body Pump', intensity: 'medium', instructor: 'David', duration: '55', spots: '9/15', booked: 9, total: 15, level: 'Beginner' },
                { time: '12:00', class: 'Hatha Yoga', intensity: 'low', instructor: 'Emma', duration: '45', spots: '8/15', booked: 8, total: 15, level: 'Beginner' },
                { time: '16:00', class: 'Spin Class', intensity: 'high', instructor: 'Johan', duration: '50', spots: '14/20', booked: 14, total: 20, level: 'All Levels' },
                { time: '17:30', class: 'Bootcamp', intensity: 'high', instructor: 'Thabo', duration: '60', spots: '5/12', booked: 5, total: 12, level: 'Advanced' },
                { time: '18:30', class: 'Boxing Fitness', intensity: 'high', instructor: 'Sipho', duration: '60', spots: '8/12', booked: 8, total: 12, level: 'Intermediate' }
            ]
        },
        { 
            day: 'saturday', 
            name: 'Saturday', 
            classes: [
                { time: '08:00', class: 'Yoga Flow', intensity: 'low', instructor: 'Sarah', duration: '75', spots: '10/15', booked: 10, total: 15, level: 'Beginner' },
                { time: '09:30', class: 'HIIT Training', intensity: 'high', instructor: 'Thabo', duration: '45', spots: '6/12', booked: 6, total: 12, level: 'Intermediate' },
                { time: '10:30', class: 'Zumba', intensity: 'medium', instructor: 'Maria', duration: '60', spots: '12/20', booked: 12, total: 20, level: 'All Levels' },
                { time: '11:30', class: 'CrossFit', intensity: 'high', instructor: 'Andre', duration: '60', spots: '5/12', booked: 5, total: 12, level: 'Advanced' },
                { time: '12:30', class: 'Spin Class', intensity: 'high', instructor: 'Johan', duration: '50', spots: '15/20', booked: 15, total: 20, level: 'All Levels' }
            ]
        },
        { 
            day: 'sunday', 
            name: 'Sunday', 
            classes: [
                { time: '09:00', class: 'Restorative Yoga', intensity: 'low', instructor: 'Emma', duration: '75', spots: '8/15', booked: 8, total: 15, level: 'Beginner' },
                { time: '10:30', class: 'Pilates', intensity: 'low', instructor: 'Lisa', duration: '55', spots: '6/12', booked: 6, total: 12, level: 'Beginner' },
                { time: '12:00', class: 'Gentle Flow', intensity: 'low', instructor: 'Sarah', duration: '60', spots: '10/15', booked: 10, total: 15, level: 'Beginner' },
                { time: '15:00', class: 'Family Yoga', intensity: 'low', instructor: 'Emma', duration: '45', spots: '12/15', booked: 12, total: 15, level: 'Family' }
            ]
        }
    ];
    
    scheduleContainer.innerHTML = schedule.map(day => `
        <div class="schedule-day" data-day="${day.day}">
            <h3 class="day-header">${day.name}</h3>
            <div class="class-time-slots">
                ${day.classes.map(cls => {
                    const availableSpots = cls.total - cls.booked;
                    const spotsClass = availableSpots < 4 ? 'low-spots' : '';
                    return `
                        <div class="time-slot ${spotsClass}" onclick="bookScheduleClass('${cls.class}', '${cls.time}', '${cls.instructor}')">
                            <span class="time">${cls.time}</span>
                            <div class="class-info-card">
                                <h4>
                                    ${cls.class}
                                    <span class="intensity ${cls.intensity}">${cls.intensity}</span>
                                </h4>
                                <p class="instructor"><i class="fas fa-user"></i> ${cls.instructor}</p>
                                <p class="duration"><i class="far fa-clock"></i> ${cls.duration} min</p>
                                <p class="level"><i class="fas fa-signal"></i> ${cls.level}</p>
                                <p class="spots"><i class="fas fa-users"></i> ${availableSpots}/${cls.total} spots left</p>
                                ${availableSpots < 4 ? '<span class="almost-full">Almost full!</span>' : ''}
                                <button class="btn-book-schedule" onclick="event.stopPropagation(); bookScheduleClass('${cls.class}', '${cls.time}', '${cls.instructor}')">Book Now</button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `).join('');
    
    // Store schedule data for later use
    window.scheduleData = schedule;
}

// ============================================
// LOAD SCHEDULE VIEW (GRID/LIST)
// ============================================
function loadScheduleView() {
    const container = document.querySelector('.schedule-container');
    if (container) {
        container.classList.add('grid-view');
    }
}

// ============================================
// EVENT LISTENERS (ALL BUTTONS CLICKABLE)
// ============================================
function initializeEventListeners() {
    // Navigation menu clicks
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            closeMenu();
        });
    });

    // Class filter buttons
    document.querySelectorAll('.class-filters .filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.class-filters .filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterClasses(this.dataset.category);
        });
    });

    // Membership toggle buttons
    document.querySelectorAll('.membership-toggle .toggle-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.membership-toggle .toggle-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            togglePricing(this.dataset.period);
        });
    });

    // Schedule filter buttons
    document.querySelectorAll('.schedule-filters .filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.schedule-filters .filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterSchedule(this.dataset.day);
        });
    });

    // Schedule view buttons (GRID/LIST functionality)
    document.querySelectorAll('.schedule-view .view-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.schedule-view .view-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            toggleScheduleView(this.dataset.view);
        });
    });

    // Special plan buttons
    document.querySelectorAll('.special-plan').forEach(plan => {
        plan.addEventListener('click', function() {
            const planType = this.querySelector('h4').textContent;
            showSpecialPlanModal(planType);
        });
    });

    // Login button
    const loginBtn = document.querySelector('.btn-login');
    if (loginBtn) {
        loginBtn.addEventListener('click', showLoginModal);
    }

    // Signup button
    const signupBtn = document.querySelector('.btn-signup');
    if (signupBtn) {
        signupBtn.addEventListener('click', showSignupModal);
    }

    // Hero button
    const heroBtn = document.querySelector('.hero .btn-primary');
    if (heroBtn) {
        heroBtn.addEventListener('click', showSignupModal);
    }

    // Close buttons
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    });

    // Forms
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    const paymentForm = document.getElementById('paymentForm');
    if (paymentForm) {
        paymentForm.addEventListener('submit', handlePayment);
    }

    // Window click for modals
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
            document.body.style.overflow = '';
        }
    });

    // Orientation change
    window.addEventListener('orientationchange', function() {
        setTimeout(() => {
            fixViewportHeight();
            closeMenu();
        }, 100);
    });

    // Resize event
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            fixViewportHeight();
            if (window.innerWidth > 768) {
                closeMenu();
            }
        }, 250);
    });
}

// ============================================
// SCROLL FUNCTION
// ============================================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerOffset = 70;
        const elementPosition = section.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// ============================================
// FILTER FUNCTIONS
// ============================================
function filterClasses(category) {
    const classCards = document.querySelectorAll('.class-card');
    classCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.5s';
        } else {
            card.style.display = 'none';
        }
    });
}

function togglePricing(period) {
    const prices = document.querySelectorAll('.membership-price .price');
    const periods = document.querySelectorAll('.membership-price .period');
    const savingsNotes = document.querySelectorAll('.savings-note');
    
    prices.forEach(price => {
        price.textContent = price.dataset[period];
    });
    
    periods.forEach(periodEl => {
        periodEl.textContent = periodEl.dataset[period];
    });
    
    savingsNotes.forEach(note => {
        if (note.dataset[period]) {
            note.textContent = note.dataset[period];
            note.style.display = 'block';
        } else {
            note.style.display = 'none';
        }
    });
}

function filterSchedule(day) {
    const scheduleDays = document.querySelectorAll('.schedule-day');
    scheduleDays.forEach(dayEl => {
        if (day === 'all' || dayEl.dataset.day === day) {
            dayEl.style.display = 'block';
        } else {
            dayEl.style.display = 'none';
        }
    });
}

function toggleScheduleView(view) {
    const container = document.querySelector('.schedule-container');
    if (view === 'grid') {
        container.classList.add('grid-view');
        container.classList.remove('list-view');
    } else {
        container.classList.add('list-view');
        container.classList.remove('grid-view');
    }
}

// ============================================
// BOOKING FUNCTIONS
// ============================================
function bookClass(className) {
    if (!currentUser) {
        showNotification('Please login to book a class', 'error');
        showLoginModal();
        return;
    }
    
    showNotification(`Select a time for ${className} from the schedule`, 'info');
    scrollToSection('schedule');
}

function bookScheduleClass(className, time, instructor) {
    if (!currentUser) {
        showNotification('Please login to book a class', 'error');
        showLoginModal();
        return;
    }
    
    const booking = {
        id: Date.now(),
        className: className,
        time: time,
        instructor: instructor,
        userId: currentUser.id,
        userName: currentUser.name,
        bookingDate: new Date().toLocaleString(),
        status: 'confirmed'
    };
    
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    showNotification(`✅ Booked ${className} at ${time} with ${instructor}`, 'success');
}

// ============================================
// MEMBERSHIP FUNCTIONS
// ============================================
function selectMembership(planName, price) {
    if (!currentUser) {
        showNotification('Please sign up or login first', 'error');
        showSignupModal();
        return;
    }
    
    showPaymentModal(planName, price);
}

function showPaymentModal(planName, price) {
    const modal = document.getElementById('paymentModal');
    const amountEl = document.getElementById('paymentAmount');
    
    if (amountEl) {
        amountEl.textContent = `Total: R${price}/month for ${planName} Plan`;
    }
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function handlePayment(event) {
    event.preventDefault();
    
    const cardNumber = document.getElementById('cardNumber').value;
    
    if (cardNumber.replace(/\s/g, '').length < 16) {
        showNotification('Invalid card number', 'error');
        return;
    }
    
    showNotification('Processing payment...', 'info');
    
    setTimeout(() => {
        document.getElementById('paymentModal').style.display = 'none';
        document.getElementById('paymentForm').reset();
        document.body.style.overflow = '';
        showNotification('✅ Payment successful! Welcome to FitLife SA!', 'success');
        
        if (currentUser) {
            currentUser.membershipActive = true;
            sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
        }
    }, 2000);
}

// ============================================
// SPECIAL PLAN FUNCTIONS
// ============================================
function showStudentPlan() {
    showSpecialPlanModal('Student');
}

function showCorporatePlan() {
    showSpecialPlanModal('Corporate');
}

function showDayPass() {
    showSpecialPlanModal('Day Pass');
}

function showFamilyPlan() {
    showSpecialPlanModal('Family');
}

function showSpecialPlanModal(planType) {
    let details = '';
    let price = '';
    
    switch(planType) {
        case 'Student':
            price = 'R450/month';
            details = `
                <p><strong>Price:</strong> R450/month</p>
                <p><strong>Discount:</strong> 15% off any membership</p>
                <p><strong>Requirements:</strong> Valid student ID required</p>
                <p><strong>Benefits:</strong> All regular membership benefits apply</p>
            `;
            break;
        case 'Corporate':
            price = 'From R650/month';
            details = `
                <p><strong>Group rates for 5+ employees</strong></p>
                <p><strong>Benefits:</strong></p>
                <ul>
                    <li>Customized fitness programs</li>
                    <li>On-site classes available</li>
                    <li>Corporate wellness tracking</li>
                    <li>Invoicing available</li>
                </ul>
            `;
            break;
        case 'Day Pass':
            price = 'R180/day';
            details = `
                <p><strong>Price:</strong> R180 for full day access</p>
                <p><strong>Includes:</strong></p>
                <ul>
                    <li>Full gym access</li>
                    <li>All group classes</li>
                    <li>Locker room access</li>
                    <li>Towel service</li>
                </ul>
                <p><strong>Valid:</strong> 6 AM - 10 PM</p>
            `;
            break;
        case 'Family':
            price = 'R1,299/month';
            details = `
                <p><strong>Price:</strong> R1,299/month</p>
                <p><strong>Includes:</strong> 2 adults + 2 children under 18</p>
                <p><strong>Benefits:</strong></p>
                <ul>
                    <li>All family members get full access</li>
                    <li>Kids fitness programs on weekends</li>
                    <li>Family locker room</li>
                    <li>20% off kids birthday parties</li>
                </ul>
            `;
            break;
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="this.closest('.modal').remove(); document.body.style.overflow = '';">&times;</span>
            <h2>${planType} Membership</h2>
            <div class="special-plan-details">
                ${details}
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="this.closest('.modal').remove(); document.body.style.overflow = '';">Close</button>
                <button class="btn-primary" onclick="inquireSpecialPlan('${planType}')">Inquire Now</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

function inquireSpecialPlan(planType) {
    if (!currentUser) {
        showNotification('Please login to inquire', 'error');
        document.querySelector('.modal').remove();
        document.body.style.overflow = '';
        showLoginModal();
        return;
    }
    
    showNotification(`✅ Inquiry sent for ${planType} plan. We'll contact you soon!`, 'success');
    setTimeout(() => {
        document.querySelector('.modal').remove();
        document.body.style.overflow = '';
    }, 2000);
}

// ============================================
// AUTH FUNCTIONS
// ============================================
function showLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function showSignupModal() {
    document.getElementById('signupModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        document.getElementById('loginModal').style.display = 'none';
        document.getElementById('loginForm').reset();
        document.body.style.overflow = '';
        updateUIForLoggedInUser();
        showNotification(`Welcome back, ${user.name}!`, 'success');
    } else {
        showNotification('Invalid email or password. Try thabo@example.co.za / password123', 'error');
    }
}

function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    const membershipType = document.getElementById('membershipType').value;
    
    if (password !== confirm) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (users.some(u => u.email === email)) {
        showNotification('Email already registered', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        membershipType,
        membershipActive: false,
        joinDate: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    sessionStorage.setItem('currentUser', JSON.stringify(newUser));
    
    document.getElementById('signupModal').style.display = 'none';
    document.getElementById('signupForm').reset();
    document.body.style.overflow = '';
    updateUIForLoggedInUser();
    showNotification(`Welcome to FitLife SA, ${name}!`, 'success');
    
    let price = membershipType === 'basic' ? '599' : membershipType === 'premium' ? '899' : '1299';
    showPaymentModal(membershipType.charAt(0).toUpperCase() + membershipType.slice(1), price);
}

function updateUIForLoggedInUser() {
    const navButtons = document.querySelector('.nav-buttons');
    if (!navButtons) return;
    
    if (currentUser) {
        navButtons.innerHTML = `
            <span class="user-greeting">👋 ${currentUser.name.split(' ')[0]}</span>
            <button class="btn-logout" onclick="handleLogout()">Logout</button>
        `;
    } else {
        navButtons.innerHTML = `
            <button class="btn-login" onclick="showLoginModal()">Login</button>
            <button class="btn-signup" onclick="showSignupModal()">Join Now</button>
        `;
    }
}

function handleLogout() {
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    updateUIForLoggedInUser();
    closeMenu();
    showNotification('Logged out successfully', 'success');
}

// ============================================
// LOCATION FUNCTIONS
// ============================================
function showLocationDetails(city) {
    let details = {};
    
    const locations = {
        'Cape Town': {
            image: 'https://images.pexels.com/photos/2339009/pexels-photo-2339009.jpeg?auto=compress&cs=tinysrgb&w=600',
            address: 'V&A Waterfront, Cape Town',
            phone: '021 123 4567',
            email: 'capetown@fitlifestudio.co.za',
            manager: 'Sarah van der Merwe',
            features: ['Table Mountain Views', 'Roof-top Yoga Deck', 'Spa & Sauna', 'Smoothie Bar', 'Parking Available'],
            classes: ['Yoga', 'HIIT', 'Spin', 'Pilates']
        },
        'Johannesburg': {
            image: 'https://images.pexels.com/photos/1033729/pexels-photo-1033729.jpeg?auto=compress&cs=tinysrgb&w=600',
            address: 'Sandton City, Johannesburg',
            phone: '011 234 5678',
            email: 'joburg@fitlifestudio.co.za',
            manager: 'Thabo Nkosi',
            features: ['24/7 Access', 'Business Lounge', 'Personal Training Studio', 'Juice Bar', 'Valet Parking'],
            classes: ['Boxing', 'CrossFit', 'Strength', 'Zumba']
        },
        'Durban': {
            image: 'https://images.pexels.com/photos/16140118/pexels-photo-16140118/free-photo-of-aerial-view-of-durban-south-africa.jpeg?auto=compress&cs=tinysrgb&w=600',
            address: 'Gateway Theatre, Durban',
            phone: '031 345 6789',
            email: 'durban@fitlifestudio.co.za',
            manager: 'Emma Botha',
            features: ['Ocean Views', 'Beach Access', 'Outdoor Training Area', 'Smoothie Bar', 'Surfboard Storage'],
            classes: ['Yoga', 'Pilates', 'Spin', 'Bootcamp']
        }
    };
    
    details = locations[city];
    if (!details) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-content location-modal">
            <span class="close" onclick="this.closest('.modal').remove(); document.body.style.overflow = '';">&times;</span>
            <h2>${city} Studio 🇿🇦</h2>
            <div class="location-modal-content">
                <img src="${details.image}" alt="${city}" loading="lazy">
                
                <div class="location-modal-info">
                    <div class="info-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <p>${details.address}</p>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-phone"></i>
                        <p>${details.phone}</p>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-envelope"></i>
                        <p>${details.email}</p>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-user-tie"></i>
                        <p>Manager: ${details.manager}</p>
                    </div>
                </div>
                
                <h3>Features</h3>
                <div class="features-list">
                    ${details.features.map(f => `<span class="feature-tag">${f}</span>`).join('')}
                </div>
                
                <h3>Popular Classes</h3>
                <div class="features-list">
                    ${details.classes.map(c => `<span class="feature-tag">${c}</span>`).join('')}
                </div>
                
                <button class="btn-primary" onclick="window.location.href='#schedule'; this.closest('.modal').remove(); document.body.style.overflow = '';">View Schedule</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

// ============================================
// NOTIFICATION FUNCTIONS
// ============================================
function notifyMe(city) {
    if (!currentUser) {
        showNotification('Please login to get notified', 'info');
        showLoginModal();
        return;
    }
    
    const notification = {
        id: Date.now(),
        userId: currentUser.id,
        userEmail: currentUser.email,
        city: city,
        date: new Date().toLocaleString()
    };
    
    notifications.push(notification);
    localStorage.setItem('notifications', JSON.stringify(notifications));
    
    showNotification(`✅ You'll be notified when ${city} opens in 2026!`, 'success');
}

function registerEarlyBird() {
    const email = document.getElementById('earlyBirdEmail').value;
    
    if (!email) {
        showNotification('Please enter your email address', 'error');
        return;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    const registration = {
        id: Date.now(),
        email: email,
        date: new Date().toLocaleString()
    };
    
    earlyBirdRegistrations.push(registration);
    localStorage.setItem('earlyBird', JSON.stringify(earlyBirdRegistrations));
    
    showNotification('🎉 Thanks! You get 30% off when we open in 2026!', 'success');
    document.getElementById('earlyBirdEmail').value = '';
}

// ============================================
// NOTIFICATION DISPLAY
// ============================================
function showNotification(message, type) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ============================================
// CLOSE MODAL FUNCTION
// ============================================
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    document.body.style.overflow = '';
}

// ============================================
// MAKE ALL FUNCTIONS GLOBALLY AVAILABLE
// ============================================
window.toggleMenu = toggleMenu;
window.closeMenu = closeMenu;
window.showLoginModal = showLoginModal;
window.showSignupModal = showSignupModal;
window.bookClass = bookClass;
window.bookScheduleClass = bookScheduleClass;
window.selectMembership = selectMembership;
window.showStudentPlan = showStudentPlan;
window.showCorporatePlan = showCorporatePlan;
window.showDayPass = showDayPass;
window.showFamilyPlan = showFamilyPlan;
window.handleLogout = handleLogout;
window.showLocationDetails = showLocationDetails;
window.notifyMe = notifyMe;
window.registerEarlyBird = registerEarlyBird;
window.closeModal = closeModal;
window.showClassDetails = showClassDetails;
window.inquireSpecialPlan = inquireSpecialPlan;