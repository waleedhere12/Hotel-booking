// ELEMENTS
let roomDiv = document.querySelector('.rooms-div')

let formPopup = document.querySelector('.popup-overlay')
let tBody = document.querySelector('.tableBody')
console.log(tBody)
let bookingRooms = JSON.parse(localStorage.getItem('bookingRooms')) || []
let bookingCountEl = document.querySelector('.no-of-booking')
if (bookingCountEl) bookingCountEl.innerText = bookingRooms.length

let countBooking = 0;
// ROOM DATA
let rooms = [
    {
        img: "imgs/imgNo1.png",
        name: "The Studio",
        view: "Garden",
        roomIntro: "A quiet room facing the coutyard, with a daybed nook and writing desk by the window",
        bedName: "Queen Bed",
        bedSize: "24m",
        guest: "Sleep 2",
        price: 145,
        perNight: "/ night",
        id: 1,
    },
    {
        img: "imgs/imgNo2.png",
        name: "The Loft",
        view: "CITY VIEW",
        roomIntro: "Split-level room with exposed beams and a private balcony looking out over the rooftops.",
        bedName: "Queen Bed",
        bedSize: "38 m",
        guest: "Sleep 2",
        price: 185,
        perNight: "/ night",
        id: 2,
    },
    {
        img: "imgs/imgNo3.png",
        name: "Ocean Suite",
        view: "SEA VIEW",
        roomIntro: "Top-floor suite with a soaking tub positioned to catch the sunrise over the water.",
        bedName: "King Bed",
        bedSize: "42 m",
        guest: "Sleep 3",
        price: 260,
        perNight: "/ night",
        id: 3,
    },
    {
        img: "imgs/imgNo4.png",
        name: "The Nook",
        view: "TWIN ROOM",
        roomIntro: "Two long-stay friends, one quiet room — twin beds, a shared desk, and a window seat between them.",
        bedName: "Two twin beds",
        bedSize: "20 m",
        guest: "Sleep 2",
        price: 100,
        perNight: "/ night",
        id: 4,
    },
    {
        img: "imgs/imgNo5.png",
        name: "Family",
        view: "TWO ROOMS",
        roomIntro: "A connecting two-room suite with a bunk alcove for the kids and a sitting room for everyone else.",
        bedName: "King Bed + bunks",
        bedSize: "48m",
        guest: "Sleep 4",
        price: 250,
        perNight: "/ night",
        id: 5,
    },
    {
        img: "imgs/imgNo6.png",
        name: "The Penthouse",
        view: "PRIVATE TERRACE",
        roomIntro: "The whole top corner of the house: a wraparound terrace, a freestanding tub, and the best light of the day.",
        bedName: "King Bed",
        bedSize: "68 m",
        guest: "Sleep 4",
        price: 420,
        perNight: "/ night",
        id: 6,
    },

]

function creatingRooms() {
    if (!roomDiv) return
    rooms.forEach((room) => {
        let createRoom = document.createElement('div')
        createRoom.classList.add('each-room')
        createRoom.innerHTML = `
    <img src="${room.img}" alt="">
    <h1 class="room-name">${room.name}</h1>
    <p class="room-view">${room.view}</p>
    <h6 class="room-intro">${room.roomIntro}</h6>
        <div class="beds-size">
            <p>${room.bedName}</p>
            <p>${room.bedSize}</p>
            <p>${room.guest}</p>
        </div>
    <hr>
        <div class="price-and-reserved-btn">
            <h1>$ ${room.price}<span class="per-night">${room.perNight}</span></h1>
            <button class = "reserve" onclick= "reserveRoom(${room.id})">Reserve</button>
        </div>
    `
        roomDiv.appendChild(createRoom)
    })
}


// FORM 
function reserveRoom(id) {
    if (!formPopup) return
    let selectedRoom = rooms.find(room => room.id === id);

    formPopup.innerHTML = `
        <div class="form-container">
            <div class="reverse-room-name-remove-popup-btn">
                <h1>Reserve ${selectedRoom.name}</h1>
                <button onclick="removePopup()">X</button>
            </div>

            <div class="name-input">
                <label>Full name</label>
                <input class = "customer-name" type="text" required>
            </div>

            <div class="email-and-number">
                <div class="gmail-div">
                    <label>Email</label>
                    <input class = "customer-email" type="email">
                </div>

                <div class="phone-div">
                    <label>Phone</label>
                    <input class = "customer-phone"  type="number">
                </div>
            </div>

            <div class="check-in-and-check-out">
                <div class="check-in-div">
                    <label>Check in</label>
                    <input class = "customer-check-in" type="date">
                </div>

                <div class="check-out-div">
                    <label>Check out</label>
                    <input class = "customer-check-out" type="date">
                </div>
            </div>

            <div class="guest">
                <label>Guest</label>
                <input class = "number-of-guest" type="number">
            </div>

            <button class="confirm-reservation" onclick="confirmReservation(${selectedRoom.id})">Confirm reservation</button>
        </div>
    `;




    formPopup.classList.add('active');
}

// CONFIRM RESERVATION 
function confirmReservation(id) {
    let tableData = rooms.find(room => room.id === id)
    let customerName = document.querySelector('.customer-name').value
    let customerEmail = document.querySelector('.customer-email').value
    let customerPhone = document.querySelector('.customer-phone').value
    let customerCheckIn = document.querySelector('.customer-check-in').value
    let customerCheckOut = document.querySelector('.customer-check-out').value
    let customerNumbers = document.querySelector('.number-of-guest').value

    if (customerName === "" || customerEmail === "" || customerPhone === "" || customerCheckIn === "" || customerCheckOut === "" || customerNumbers === "") return alert("Please fill all the fields")
    if (customerCheckIn > customerCheckOut) {
        alert("Check out date must be later than check in date")
        return
    } else {
        bookingRooms.push({
            name: customerName,
            email: customerEmail,
            phone: customerPhone,
            checkIn: customerCheckIn,
            checkOut: customerCheckOut,
            guest: customerNumbers
        })
    }

    countBooking++;
    if (countBooking === 9) {
        alert("Maximum booking reached. Please try again later.")
        return
    }
    if (bookingCountEl) bookingCountEl.innerText = bookingRooms.length



    localStorage.setItem('bookingRooms', JSON.stringify(bookingRooms))
    renderBookingTable()
    removeExpiredBookings()
    removePopup()
}

// RENDER BOOKING TABLE
function renderBookingTable() {
    if (!tBody) return // we're not on the booking page — nothing to render
    tBody.innerHTML = bookingRooms.map((item) => `
        <tr>
            <td>${item.name}</td>
            <td>${item.email}</td>
            <td>${item.phone}</td>
            <td>${item.checkIn}</td>
            <td>${item.checkOut}</td>
            <td>${item.guest}</td>
            <td>${getCountdown(item.checkOut)}</td>
        </tr>
    `).join('')
}


// UTILITIES
function getTodayString() {
    let today = new Date()
    let yyyy = today.getFullYear()
    let mm = String(today.getMonth() + 1).padStart(2, '0')
    let dd = String(today.getDate()).padStart(2, '0')
    return `${yyyy}-${mm}-${dd}`
}

function removeExpiredBookings() {
    let todayStr = getTodayString()
    bookingRooms = bookingRooms.filter(item => item.checkOut > todayStr)
    localStorage.setItem('bookingRooms', JSON.stringify(bookingRooms))
}
function getCountdown(targetDateStr) {
    let target = new Date(targetDateStr)
    target.setHours(23, 59, 59, 999) // treat checkout as end of that day
    let now = new Date()
    let diff = target - now

    if (diff <= 0) return "Checked out"

    let days = Math.floor(diff / (1000 * 60 * 60 * 24))
    let hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

    return `${days}d ${hours}h ${minutes}m`
}
setInterval(() => {
    removeExpiredBookings()
    renderBookingTable()
}, 60000) // recalculates every minute
removeExpiredBookings()
creatingRooms()
renderBookingTable()

// REMOVE POPUP
function removePopup() {
    formPopup.classList.remove('active')
}