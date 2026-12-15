

function RookieAttempt() {
    const date = new Date();

    function Clock() {
        let HH = date.getHours();
        let MM = date.getMinutes();

        let SS = date.getSeconds();

        setInterval(() => {
            if(SS >= 60) {
                SS = SS % 60;
                MM++;
            }
            if(MM >= 60) {
                MM = MM % 60;
                HH++;
            }
            if(HH >= 24) HH = HH % 24;
            console.log(`${HH < 10 ? `0${HH}` : HH}:${MM < 10 ? `0${MM}` : MM}:${SS < 10 ? `0${SS}` : SS}`);
            SS++;
        },1000);
    }

    Clock();
}

function Clock() {
    
    setInterval(() => { // can also use setTimeOut here by calling it recursively
        const date = new Date();

        const HH = String(date.getHours()).padStart(2, 0);
        const MM = String(date.getMinutes()).padStart(2, 0);
        const SS = String(date.getSeconds()).padStart(2, 0);

        console.log(`${HH}:${MM}:${SS}`);
    }, 1000);
}

//Clock();

function displayClock() {

    function displayTime() {

        const date = new Date();

        const hours = date.getHours();
        const minutes = date.getMinutes();
        const seconds = date.getSeconds();

        const HH = String(hours % 12 || 12).padStart(2, '0');
        const MM = String(minutes).padStart(2, '0');
        const SS = String(seconds).padStart(2, '0');

        const period = hours >= 12 ? 'PM' : 'AM';

        console.log(`${HH}:${MM}:${SS} ${period}`);
    }

    displayTime();

    setInterval(displayTime, 1000);
}

displayClock();

