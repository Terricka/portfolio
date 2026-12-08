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
                        start: startProgress,
                        end: startProgress + 1
                    }
                }, 0);


                item.addEventListener("click", () => {
                    orbitTimeline.paused(!orbitTimeline.paused());
                });
            })

    
            // const container = document.getElementById('circle-container');

            // const radius = container.clientWidth * .2 ; // Half of the container's width/height
            // const centerX = container.offsetWidth / 2;
            // const centerY = container.offsetHeight / 2;
            // const speed = 0.03

            // let angle = 0;

            // console.log(radius, centerX, centerY)

            // const items = j$('.project-window').toArray();

            // function animate () {
            //     items.forEach((item, index) => {
            //         const x = centerX + radius * Math.cos(angle);
            //         const y = centerY + radius * Math.sin(angle);

            //         // 2. Apply positions (subtract half the item's width/height to center it)
            //         item.style.left = `${x - 15}px`;
            //         item.style.top = `${y - 15}px`;

            //         // 3. Increment the angle for the next frame
            //         angle += speed;

            //         // 4. Loop smoothly
            //         requestAnimationFrame(moveItems);
            //     })
            // }
            // animate()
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

        function initializeGallery () {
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

                    // moveItems();
                }, 1000)

            })
 
        }

        hideGallery()
        labelGalleries();
        placeDivsOnCircle();
        initializeGallery();

        setTimeout(() => {
            moveItems()
        }, 3000)
    // })
})


// make every window draggable
let topZ = 100;

document.addEventListener('click', e => { 
    const projectWindow = e.target.closest('.project-window');
    e.preventDefault();
    projectWindow.style.zIndex = ++topZ;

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
