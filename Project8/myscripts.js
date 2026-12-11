var imgArray = [
            'image1lg.jpg',
            'image2lg.jpg',
            'image3lg.jpg',
            'image4lg.jpg'
        ];
        var titleArray = [
            'Northern Cardinal',
            'Great Horned Owl',
            'California Quail',
            'Great Blue Heron'
        ];
        var resourcePath = location.pathname.indexOf('/Templates/') !== -1 ? '../Images/' : 'Images/';
        var imgPath = resourcePath + 'fullsize/';
        var loadedImages = [];

        function swapImage(imgID) {
            var theImage = document.getElementById('theImage');
            var textDiv = document.getElementById('bottomText');
            theImage.src = imgPath + imgArray[imgID];
            theImage.alt = titleArray[imgID];
            textDiv.textContent = titleArray[imgID];

            var buttons = document.querySelectorAll('.thumb-button');
            buttons.forEach(function (button, index) {
                var isActive = index === imgID;
                button.classList.toggle('active', isActive);
                button.setAttribute('aria-pressed', String(isActive));
            });
        }

        function preloadImages() {
            var paths = [
                resourcePath + 'print1.jpg', resourcePath + 'print2.jpg',
                resourcePath + 'BackyardBirdLogo.jpg', resourcePath + 'BackyardBirdLogo2.jpg'
            ];
            imgArray.forEach(function (filename) {
                paths.push(imgPath + filename);
            });
            paths.forEach(function (path) {
                var image = new Image();
                image.src = path;
                loadedImages.push(image);
            });
        }

function rolloverLogo(active) {
    document.getElementById('logo').src = resourcePath + (active ? 'BackyardBirdLogo2.jpg' : 'BackyardBirdLogo.jpg');
}
