var j$ = jQuery.noConflict();

let finalPlacements = [];
let initialPlacements = []

j$(function() {
    // document.addEventListener('DOMContentLoaded', () => {
    
        function hideGallery () {
           const imagesToHide = document.querySelectorAll('[data-is-active="false"');
            j$(imagesToHide).hide() 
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
            const width = window.innerWidth - 400;
            const height = window.innerHeight;
            const perimeter = (width * 2) + (height * 2);
            const totalItems = items.length;
            const steps = perimeter / totalItems

            console.log(finalPlacements)

            items.forEach((item, index) => {
                // const distance = index * steps;
                // if (distance < width) {
                // // Top edge (left to right)
                //     x = distance + (width * .2);
                //     y = 0 + 200;
                // } else if (index === 3) {
                //     // Right edge (top to bottom)
                //     x = width + 200;
                //     y = height / 2;
                // } else if (distance < width * 3) {
                //     // Bottom edge (right to left)
                //     x = width - (distance - width * 2);
                //     y = height - 200;
                // } else {
                //     // Left edge (bottom to top)
                //     x = 150;
                //     y = height / 2;
                // }
                // item.style.position = 'absolute';

                 const maxX = window.innerWidth - item.offsetWidth;
                const maxY = window.innerHeight - item.offsetHeight;

                const randomX = Math.floor(Math.random() * maxX);
                const randomY = Math.floor(Math.random() * maxY);

                item.style.left = `${randomX}px`;
                item.style.top = `${randomY}px`;
                item.style.transform = 'translate(-50%, -50%)';

                console.log(finalPlacements[index], randomX, randomY)

                setTimeout(() => {
                    gsap.to(
                        item,
                        {
                            x: (finalPlacements[index][0] < randomX ? `-=${randomX - finalPlacements[index][0]}` : `+=${finalPlacements[index][0] - randomX}`),
                            y: (finalPlacements[index][0] < randomY ? `-=${randomY - finalPlacements[index][1]}` : `+=${finalPlacements[index][1] - randomY}`),
                            // x: (finalPlacements[index][0] > randomX ? `-=${(finalPlacements[index][0] - randomX)}` : `-=${(finalPlacements[index][0] - randomX)}`),
                            // y: (finalPlacements[index][1] > randomY ? (finalPlacements[index][1] - randomY) : finalPlacements[index][1]) - randomY,
                            duration: 1,
                            ease: "power2.out"
                        },

                    )
                    
                    // // gsap.to(item, { x: 0, y: 0, duration: 1, ease: "power2.out" });
                    // gsap.fromTo(item, 
                    //     { x: x, y: y },
                    //     { 
                    //         x: finalPlacements[index][0], 
                    //         y: finalPlacements[index][1], 
                    //         duration: 1, 
                    //         ease: "power2.out" 
                    //         }
                    //     );

                     
                    // item.style.transform = "translate(0, 0)";
                }, 2000)

            })

            
        }

        hideGallery()
        labelGalleries();
        placeDivsOnCircle();
        initializeGallery();
        // gsap.from(".project-window", {
        //     y: -80,
        //     opacity: 1,
        //     ease: "bounce.inOut",
        // });
        // loadImageCounts()
    // })
})


// make every window draggable
let topZ = 100;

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
