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
        var imgPath = 'Images/fullsize/';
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
                'Images/print1.jpg', 'Images/print2.jpg',
                'Images/BackyardBirdLogo.jpg', 'Images/BackyardBirdLogo2.jpg'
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


 document.addEventListener('DOMContentLoaded', function () {
    var survey = document.getElementById('birdSurvey');
    if (survey) {
        survey.addEventListener('submit', function (event) {
            event.preventDefault();
            document.getElementById('surveyResult').textContent = 'Thank you for completing the practice survey. Your answers have not been sent.';
        });
    }
});
