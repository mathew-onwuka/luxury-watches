window.onload = function(){
$(document).ready(function(){
	$('#menu').click(
		function(){
			$('#second-nav').animate.slideToggle('slow');
	},
	function(){
		$('#second-nav').slideToggle('slow')
	}
	);
})
var slides = document.querySelectorAll('.slider .snap');
	var noOfSlides = slides.length;
	var currentSlide = 0;
	var slideInterval = setInterval(nextSlide, 4000);

	function nextSlide() {
	slides[currentSlide].setAttribute('class', 'snap');
	currentSlide = (currentSlide + 1) % noOfSlides;
	slides[currentSlide].setAttribute('class', 'snap mike');
	}


	$(document).ready(function(){
	$('.logo_menu').click(
		function(){
			$('#about-navg').animate.slideToggle('slow');
	},
	function(){
		$('#about-navg').slideToggle('slow')
	}
	);
})
}