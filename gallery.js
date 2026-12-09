var j$ = jQuery.noConflict();

let finalPlacements = [];
let initialPlacements = []
let projectDivs = []
let divStyles = []

j$(function() {
    // document.addEventListener('DOMContentLoaded', () => {

        j$('.maximize-button').click((evt) => {
            // console.log(this, evt)
            const windowDoc = evt.currentTarget.parentElement.parentElement;
            const windowId = parseInt(windowDoc.id.split('project-window-')[1]);
            j$(windowDoc).toggleClass('maximized')
        })   
        
        j$('.up-button').click(() => {
            moveUpList()
        })

        j$('.down-button').click(() => {
            moveDownList()
        })

        function hideGallery () {
           const imagesToHide = document.querySelectorAll('[data-is-active="false"');
            j$(imagesToHide).hide() 
        }
        
        function moveItems () {
            gsap.registerPlugin(MotionPathPlugin);
            const items = gsap.utils.toArray(".project-window");
            const orbitTimeline = gsap.timeline({ repeat: -1 });
            // const startProgress = index / items.length;

            items.forEach((item, index) => {
                const startProgress = index / items.length;
                orbitTimeline.to(item, {
                    duration: 20,
                    repeat: -1,
                    ease: "none",
                    motionPath: {
                        path: "#circle",
                        align: "#circle",
                        alignOrigin: [0.5, 0.5], // Centers the div on the path
                        autoRotate: false,        // Set to true if the div should tilt with the curve
                        start: -startProgress,
                        end: -startProgress -1
                    }
                }, 0);


                item.addEventListener("click", () => {
                    orbitTimeline.paused(!orbitTimeline.paused());
                });
            })
        }


        function changeImage (galleryIndex, imageIndex) {
            const windowGalleries = document.querySelectorAll('.window-gallery')
            const currentGallery = windowGalleries[galleryIndex];
            const images = j$(currentGallery).children('.image').toArray()
            j$(images).attr('data-is-active', false)
            j$(images[imageIndex-1]).attr('data-is-active', true).show()
        
            const countButtons = j$('.image-count a').toArray();
            j$(countButtons).attr('data-count-is-active', false)
            j$(countButtons[imageIndex-1]).attr('data-count-is-active', true)
        }

        function loadImageCounts (gallery, galleryIndex) {
            const images = j$(gallery).children('.image').toArray()
            const x = galleryIndex
            for (let i = 1; i < images.length + 1 + 0; i++) {
                const link = document.createElement('a');
                link.href="image-" + x + "-" + (i+1)
                link.text=i
                link.addEventListener('click', function (event) {
                    event.preventDefault()
                    changeImage(galleryIndex, i)
                })
                const imageLinks = j$(gallery).children('.image-count').toArray()[0];
                imageLinks.append(link)
            }
            // })
        }

        function labelGalleries () {
            const windowGalleries = document.querySelectorAll('.window-gallery')
            for (let i = 0; i < windowGalleries.length; i++) {
                windowGalleries[i].id = 'window-gallery-' + i
                windowGalleries[i].parentElement.parentElement.id = 'project-window-' + i
                loadImageCounts(windowGalleries[i], i)
            }
        }

        function placeDivsOnCircle () {
            finalPlacements = [];
            const container = document.getElementById('circle-container');
            const items = j$('.opening:not(".welcome-container")').toArray();


            const radius = window.innerWidth * .2 ; // Half of the container's width/height
            const centerX = container.offsetWidth / 2;
            const centerY = container.offsetHeight / 2;
            const totalItems = items.length;

            items.forEach((item, index) => {
            // Calculate the angle for the current item in radians
            // Subtracting Math.PI / 2 starts the first item at the top (12 o'clock) instead of the right (3 o'clock)
            const angle = (index / totalItems) * (2 * Math.PI) - (Math.PI / 2);

            // Calculate X and Y positions
            const x = centerX + radius * Math.cos(angle);
            const y = centerY + radius * Math.sin(angle);

            finalPlacements.push([x,y])
            // console.log(finalPlacements, item.style.left, item.style.top)

            // Apply positions
                item.style.left = `${x}px`;
                item.style.top = `${y}px`;
                item.style.zIndex = index * -1
            });

        }

        function animateBackground () {
            const body = document.getElementById('body');

            const xTo = gsap.quickTo(body, "--mouse-x", {
                duration: 0.4,
                ease: "power3.out",
                unit: "px" // Ensures GSAP appends 'px' to the number
            });

            const yTo = gsap.quickTo(body, "--mouse-y", {
                duration: 0.4,
                ease: "power3.out",
                unit: "px"
            });

            body.style.background= `
                url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='6' height='6'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 1 0 0 1 0 1 0 0 1 0 1 0 0 1 0 0 .1 .3 0'/%3E%3C/filter%3E%3Crect width='60' height='60' filter='url(%23n)'/%3E%3C/svg%3E") 0 0/6px 6px,
                radial-gradient(circle,rgba(255,255,255,.35) 0 1.5px,transparent 2px) 0 0/42px 42px,
                radial-gradient(circle,rgba(255,255,255,.3) 0 1px,transparent 1.5px) 0 0/14px 14px,
                radial-gradient(circle,rgba(30,0,70,.22) 0 1px,transparent 1.5px) 7px 7px/14px 14px,
                radial-gradient(ellipse 60% 55% at 15% 20%,#42ff2d 0,transparent 70%),
                radial-gradient(ellipse 55% 60% at 85% 15%,#8a00b8 0,transparent 70%),
                radial-gradient(ellipse 60% 60% at 80% 85%,#17181b 0,transparent 70%),
                radial-gradient(ellipse 45% 45% at 20% 90%,#1a1b19 0,transparent 70%),
                #1e1d22;
            `

            body.addEventListener("mousemove", (e) => {
                const rect = body.getBoundingClientRect();
                
                // Calculate mouse position relative to the card's top-left corner
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                // Update the gradient position
                xTo(x);
                yTo(y);
            });

        }

        function initializeAnimateGallery () {
            const items = j$('.opening:not(".welcome-container")').toArray();
            projectDivs = [];
            divStyles = [];
            items.forEach((item, index) => {
                const maxX = window.innerWidth
                const maxY = window.innerHeight

                const randomX = Math.floor(Math.random() * maxX);
                const randomY = Math.floor(Math.random() * maxY);

                item.style.left = `${randomX}px`;
                item.style.top = `${randomY}px`;
                item.style.transform = 'translate(-50%, -50%)';

                setTimeout(() => {
                    gsap.to(
                        item,
                        {
                            x: (finalPlacements[index][0] < randomX ? `-=${randomX - finalPlacements[index][0]}` : `+=${finalPlacements[index][0] - randomX}`),
                            y: (finalPlacements[index][0] < randomY ? `-=${randomY - finalPlacements[index][1]}` : `+=${finalPlacements[index][1] - randomY}`),
                            duration: 1,
                            ease: "power2.out"
                        },

                    )

                    gsap.to(".welcome-container", {
                        duration: 1,
                        top: "50%",
                        left: "50%",
                        xPercent: -50,
                        yPercent: -50,
                        ease: "power2.out"
                    });

                    projectDivs.push(item)
                    divStyles.push(item.style)
                }, 1000)

            })
 
        }

        function placeDivsInList () {
            const items = gsap.utils.toArray(".project-window");
            const welcome = gsap.utils.toArray(".welcome-container")[0]
            const steps = items.length
            console.log(items[0].children[0].getBoundingClientRect())

            items.forEach((item, index) => {
                const posY = window.innerHeight - (index * 25);

                const currentX = item.getBoundingClientRect().left;
                const currentY = item.getBoundingClientRect().bottom + 25;
                const currentHeight = item.getBoundingClientRect().height;
                gsap.to(item, {
                    x: (0 < currentX ? `-=${currentX - 0}` : `+=${0 - currentX}`),
                    y: (posY < currentY ? `-=${currentY - posY}` : `+=${posY - currentY}`), // Moves card 0 by 0px, card 1 by 25px, card 2 by 50px, etc.
                    duration: 0.6,
                    stagger: 0.1,             // Delays each card's animation slightly for a cascading effect
                    ease: "power2.out",
                });
                item.style.zIndex = -index
            })

            const welcomePosX = (window.innerWidth - welcome.getBoundingClientRect().width) / 2 
            const welcomePosY = (window.innerHeight - welcome.getBoundingClientRect().height) / 2
            const welcomeCurrentX = welcome.getBoundingClientRect().left;
            const welcomeCurrentY = welcome.getBoundingClientRect().top;
            gsap.to(welcome, {
                x: (welcomePosX < welcomeCurrentX ? `-=${welcomeCurrentX - welcomePosX}` : `+=${welcomePosX - welcomeCurrentX}`),
                y: (welcomePosY < welcomeCurrentY ? `-=${welcomeCurrentY - welcomePosY}` : `+=${welcomePosY - welcomeCurrentY}`)
            })
        }

        function sizeMobileWindows () {
            const projectWindows = j$('.project-window').toArray();
            projectWindows.forEach((proj) => {
                proj.style.width = "100%"
            })
        }

        function moveUpList () {
            const items = j$('.project-window').toArray()
            const current = getDivOnTop()
            const id = parseInt(current.id.split("project-window-")[1])
            if (id === items.length) {
                return
            } else {
                items[id+1].style.zIndex = current.style.zIndex
                current.style.zIndex = id - 1
            }
        }

        function moveDownList () {
            const items = j$('.project-window').toArray()
            const current = getDivOnTop()
            const id = parseInt(current.id.split("project-window-")[1])
            if (id === 0) {
                return
            } else {
                items[id-1].style.zIndex = current.style.zIndex
                current.style.zIndex = -(id + 1)
            }
        }

        function getDivOnTop () {
            const children = Array.from(document.querySelectorAll('.project-window'));

            const highestZElement = children.reduce((topEl, currentEl) => {
                const topZ = parseInt(getComputedStyle(topEl).zIndex) || 0;
                const currentZ = parseInt(getComputedStyle(currentEl).zIndex) || 0;
                return currentZ >= topZ ? currentEl : topEl;
            });
            return highestZElement
            
        }

        hideGallery()
        animateBackground()
        labelGalleries();


        if (window.innerWidth > 768){
            placeDivsOnCircle();
            initializeAnimateGallery();

            setTimeout(() => {
                moveItems()
            }, 2000)
        } else {
            sizeMobileWindows()
            setTimeout(() => {
               placeDivsInList() 
            }, 2000)
            
        }
    // })
})


// make every window draggable
let topZ = 100;

document.addEventListener('click', e => { 
    const projectWindow = e.target.closest('.project-window');
    e.preventDefault();
    if (projectWindow) {
       projectWindow.style.zIndex = ++topZ ; 
    }
    

})

document.addEventListener('pointerdown', e => {
  const bar = e.target.closest('.win .title');
  if (!bar || e.target.closest('.tb') || e.button > 0) return;  // ignore the min/max/close buttons

  const win = bar.closest('.win');
  e.preventDefault();
  win.style.zIndex = ++topZ;                                     // bring to front

  const sx = e.clientX - win.offsetLeft;
  const sy = e.clientY - win.offsetTop;
  bar.setPointerCapture(e.pointerId);

  const move = ev => {
    win.style.left = Math.max(60 - win.offsetWidth, Math.min(innerWidth - 60, ev.clientX - sx)) + 'px';
    win.style.top  = Math.max(0, Math.min(innerHeight - 60, ev.clientY - sy)) + 'px';
  };
  const stop = () => {
    bar.removeEventListener('pointermove', move);
    bar.removeEventListener('pointerup', stop);
    bar.removeEventListener('pointercancel', stop);
  };
  bar.addEventListener('pointermove', move);
  bar.addEventListener('pointerup', stop);
  bar.addEventListener('pointercancel', stop);
});


// Give every .win its eight resize handles (existing and future ones)
const addHandles = win => {
  if (win.querySelector('.rz')) return;
  ['n','s','e','w','nw','ne','sw','se'].forEach(d => {
    const i = document.createElement('i');
    i.className = 'rz';
    i.dataset.d = d;
    win.appendChild(i);
  });
};
document.querySelectorAll('.win').forEach(addHandles);
new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(n => {
  if (n.nodeType !== 1) return;
  if (n.matches('.win')) addHandles(n);
  n.querySelectorAll('.win').forEach(addHandles);
}))).observe(document.body, { childList: true, subtree: true });

// 2) One listener that resizes whichever window's handle you grab
document.addEventListener('pointerdown', e => {
  const h = e.target.closest('.rz');
  if (!h || e.button > 0 || matchMedia('(max-width:640px)').matches) return;

  const win = h.closest('.win');
  e.preventDefault();
  const d = h.dataset.d, minW = 280, minH = 180;
  const r = { x: e.clientX, y: e.clientY, l: win.offsetLeft, t: win.offsetTop, w: win.offsetWidth, h: win.offsetHeight };
  h.setPointerCapture(e.pointerId);

  const move = ev => {
    const dx = ev.clientX - r.x, dy = ev.clientY - r.y;
    let L = r.l, T = r.t, W = r.w, H = r.h;
    if (d.includes('e')) W = Math.max(minW, r.w + dx);
    if (d.includes('s')) H = Math.max(minH, r.h + dy);
    if (d.includes('w')) { W = Math.max(minW, r.w - dx); L = r.l + r.w - W; }
    if (d.includes('n')) { T = Math.max(0, Math.min(r.t + dy, r.t + r.h - minH)); H = r.t + r.h - T; }
    Object.assign(win.style, { left: L + 'px', top: T + 'px', width: W + 'px', height: H + 'px' });
  };
  const stop = () => {
    h.removeEventListener('pointermove', move);
    h.removeEventListener('pointerup', stop);
    h.removeEventListener('pointercancel', stop);
  };
  h.addEventListener('pointermove', move);
  h.addEventListener('pointerup', stop);
  h.addEventListener('pointercancel', stop);
});
