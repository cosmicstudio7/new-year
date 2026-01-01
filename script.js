const App = (() => {
    let typingInterval = null;
    let resolutionQueue = [];

    const resolutions = [
        "Refactoring bad habits into scalable success...",
        "Deploying happiness to production...",
        "Optimizing health.exe for high performance...",
        "Squashing the bugs of 2025...",
        "Scaling new heights in cloud-nine...",
        "SELECT happiness FROM life WHERE year = 2026;",
        "Implementing ACID properties for work-life balance...",
        "Normalizing daily habits to BCNF for maximum efficiency...",
        "Committing 365 days of improvement to main...",
        "Clearing the technical debt of 2025...",
        "Merging ambition into reality with zero conflicts...",
        "Upgrading personal kernel for 2026 compatibility...",
        "Reducing latency in achieving career milestones...",
        "Increasing frame rates for every joyful moment...",
        "Clearing the cache of old regrets..."
    ];

    const shuffle = (array) => {
        let currentIndex = array.length, randomIndex;
        while (currentIndex != 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [
                array[randomIndex], array[currentIndex]];
        }
        return array;
    };

    const updateYearProgress = () => {
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 1);
        const end = new Date(now.getFullYear() + 1, 0, 1);
        const progress = ((now - start) / (end - start)) * 100;
        
        document.getElementById('progress-bar').style.width = `${progress}%`;
        document.getElementById('pct-val').innerText = `${progress.toFixed(6)}%`;
        
        requestAnimationFrame(updateYearProgress);
    };

    const typeEffect = (text) => {
        if (typingInterval) clearInterval(typingInterval);
        let i = 0;
        const target = document.getElementById('terminal-text');
        target.innerHTML = ''; 

        typingInterval = setInterval(() => {
            target.innerHTML += text.charAt(i);
            i++;
            if (i >= text.length) {
                clearInterval(typingInterval);
                typingInterval = null;
            }
        }, 40);
    };

    return {
        init: () => {
            updateYearProgress();
            resolutionQueue = shuffle([...resolutions]);
        },
        deploy: () => {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#4ade80', '#60a5fa', '#c084fc']
            });

            if (resolutionQueue.length === 0) {
                resolutionQueue = shuffle([...resolutions]);
            }

            const msg = resolutionQueue.pop();
            typeEffect(msg);
        }
    };
})();

document.addEventListener('DOMContentLoaded', App.init);