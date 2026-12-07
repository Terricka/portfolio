var j$ = jQuery.noConflict();
j$(function() {
    // document.addEventListener('DOMContentLoaded', () => {
    
        function hideGallery () {
           const imagesToHide = document.querySelectorAll('[data-is-active="false"');
            console.log('images to hide:', imagesToHide)
            j$(imagesToHide).hide() 
        }

        function changeImage (galleryIndex, imageIndex) {
            console.log('ch')
            const windowGalleries = document.querySelectorAll('.window-gallery')
            const currentGallery = windowGalleries[galleryIndex];
            const images = j$(currentGallery).children('.image').toArray()
            console.log(images)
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
            console.log(windowGalleries)
            for (let i = 0; i < windowGalleries.length; i++) {
                windowGalleries[i].id = 'window-gallery-' + i
                loadImageCounts(windowGalleries[i], i)
            }
        }

        console.log('loaded')

        

        hideGallery()
        labelGalleries();
        // loadImageCounts()
    // })
})

