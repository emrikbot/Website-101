function scrollEnd(flickelem) {
	// FLICKITY DragEnd

	if ( flickelem.options.freeScroll ) {
		flickelem.isFreeScrolling = true;
	}
	// set selectedIndex based on where flick will end up
	var index = flickelem.dragEndRestingSelect();

	if ( flickelem.options.freeScroll && !flickelem.options.wrapAround ) {
		// if free-scroll & not wrap around
		// do not free-scroll if going outside of bounding cells
		// so bounding cells can attract slider, and keep it in bounds
		var restingX = flickelem.getRestingPosition();
		flickelem.isFreeScrolling = -restingX > flickelem.cells[0].target &&
			-restingX < flickelem.getLastCell().target;
	} else if ( !flickelem.options.freeScroll && index == flickelem.selectedIndex ) {
		// boost selection if selected index has not changed
		index += flickelem.dragEndBoostSelect();
	}
	// apply selection
	// TODO refactor this, selecting here feels weird
	flickelem.select( index );
}





jQuery(document).ready(function( $ ) {


	setInterval(function () {
		var locationArray = window.location.href.split( '/' );
		locationArray.pop();
		$("a.back-btn").attr("href", locationArray.join ("/"));

	},100);


	gsap.registerPlugin(ScrollTrigger, SplitText,DrawSVGPlugin, TextPlugin);
//	ScrollTrigger.config({
//		autoRefreshEvents: "visibilitychange,DOMContentLoaded,load" // notice "resize" isn't in the list
//	});




	var scrolling = false,
		previousTop = 0,
		currentTop = 0,
		scrollDelta = 10,
		scrollOffset = 100,
		navbarHeight = $('#main-header').outerHeight(),
		isNavActive = false,
		windowWidth = window.innerWidth,
		currentTop,
		fontLoaded = false,
		lineHeightText = (windowWidth > 536) ? 220 : 50,
		isMobile = false;

	if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|ipad|iris|kindle|Android|Silk|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(navigator.userAgent)
		|| /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(navigator.userAgent.substr(0,4))) {
		isMobile = true;
	}



	$(window).on('resize', function() {

		navbarHeight = $('#main-header').outerHeight();
		$('#wrapper').css('margin-top', navbarHeight + 'px');
		windowWidth = window.innerWidth;
		//console.log(windowWidth);

		if( windowWidth > 536){
			hideMobileNav();
			lineHeightText = 220; /// For Expertise Page Hero Animation
		} else{
			lineHeightText = 50;
		}

		initRelatedSlider();

	});

	/*************************************************************************************************************************************

	 GENERAL/INIT

	 *************************************************************************************************************************************/

	function checkLoaded() {
		return document.readyState === "complete";
	}

	var readyToLoad = false;
	var theData;

	function loadingAnimation(data){

		$('body').addClass('active');
		//$('#wrapper').css('margin-top', navbarHeight + 'px');
		setPageStyle(data.next.container);
		//showHeader();
		hideMobileNav();
		formStyle();
		initContactForms();
		if(window.location.pathname!=="/") {
			launchSite(data);
		}


		/** Animate the Loading Logo */
		var dots = null;
		var TlLoading = gsap.timeline({onComplete:function(){
				if (dots) {
					dots.play();
				}
				//launchSite(data);
				readyToLoad = true;
				theData = data;
			}
		});
		if ( $( "#loading-logo-outlined" ).length) {
			TlLoading.to("#loading-logo-outlined", {duration: .1, autoAlpha: 1});
		}
		if ( $( "#loading-logo-outlined .logo-line" ).length) {
			TlLoading.from("#loading-logo-outlined .logo-line", {duration:.1, stagger: 0.1, drawSVG: 0});
		}
		if ( $( "#loading-logo-full" ).length) {
			TlLoading.to("#loading-logo-full", {duration: .1, autoAlpha: 1});
		}
		if ( $( "#loading-text" ).length) {
			TlLoading.to("#loading-text", {duration: .1, y: 0, autoAlpha: 1});
		}

		if ( $( "#loading-text>#dots" ).length) {
			dots = gsap.timeline({paused: true, repeat: -1, repeatDelay: 0.3, yoyo: false})
				.to("#loading-text #dots", {duration: 0, text: ""})
				.to("#loading-text #dots", {duration: 0.9, text: "..."})
		}



	}


	/** Check if the page is loaded */

	var readyStateCheckInterval = setInterval(function() {
		if (document.readyState === "complete" && readyToLoad) {
			clearInterval(readyStateCheckInterval);
			launchSite(theData);
			console.log('ready to load');
		}
	}, 10);



	function launchSite(data){

			/// Remove Loading
			gsap.to('#main-loading', {
				duration: .8,
				yPercent: -100,
				ease: Power4.easeIn,
				onComplete: function () {
					$('#main-loading').remove();

					$('body').removeClass('active');
					/// launch Page Animations
					initPageAnimations();
					/// Animate Navigation

					var tlNavigation = gsap.timeline({
						delay: .3,
						onComplete: function () {
							addCurrentMenuClass();
						}
					});
					showHeader();
					tlNavigation.to('#main-logo', {
						duration: .6,
						y: 0,
						autoAlpha: 1,
						ease: Power4.easeOut
					});
					tlNavigation.to('#menu-main li a', {
							duration: .6,
							y: 0,
							autoAlpha: 1,
							stagger: .1,
							ease: Power4.easeOut
						},
						'-=.3');

					tlNavigation.to('#mobile-menu-icon', {
						duration: .6,
						y: 0,
						autoAlpha: 1,
						ease: Power4.easeOut
					});

					/// Animate Content
					gsap.to(data.next.container, {
						duration: 0.8,
						autoAlpha: 1,
						ease: Power4.easeOut,
						force3D: true,
						clearProps: "y"
					});

					$(window).scrollTop(0);

				}
			});
			gsap.to("#loading-logo-wrapper", {duration: .6, y: 500, opacity: 0, delay: .2, ease: Power4.easeIn});
			gsap.to("#loading-text", {duration: .6, y: 470, opacity: 0, delay: .2, ease: Power4.easeIn});
	}


	var myLazyLoad = new LazyLoad({
		elements_selector: ".lazyload",
		callback_loaded: (el)=>{initOneLazyLoad(el)}

	});

	function initOneLazyLoad(el){
		//console.log("Loaded", el)
	}


	function init(container){
		//$('#wrapper').css('margin-top', navbarHeight + 'px');
		setPageStyle(container);
		$(window).scrollTop(0);
		addCurrentMenuClass();
		showHeader();
		hideMobileNav();
		formStyle();
		initContactForms();
		initPageAnimations();
		myLazyLoad.update();

	}

	function initHome(){
		if(!isMobile){
			initTooltip();
		}
		initReel();

		//loadBlotter();
	}

	function initWork(){


		var tlCategories = gsap.timeline({
			scrollTrigger: {
				trigger: $('#categories-navigation-wrapper'),
				start: "top 80%",
				toggleActions: "play none none reverse",
			}
		});

		tlCategories.from($('#categories-navigation-wrapper .line'), {duration:.6, width: 0, ease: Power4.easeOut, clearProps: "width"});
		tlCategories.from($('#categories-navigation li'), {duration:.4,y: 20, autoAlpha: 0, stagger: .1,ease: Power4.easeOut});


		/// Filter Works



//
//	$('#categories-navigation a').on('click', function(e) {
//		e.preventDefault();
//
//		const state = Flip.getState("#work-grid .work-card");
//
//
//
//		$('#categories-navigation a').removeClass('current');
//		var el = $(this)
//
//		var categoryID = $(this).data('category_id');
//		var count = "";
//
//
//		$('#work-grid .work-card').removeClass('active');
//		$('#work-grid .work-card[data-categories_ids~="'+categoryID+'"]').addClass('active');
//
//		Flip.from(state, {
//		    absolute: true, // uses position: absolute during the flip to work around flexbox challenges
//		    duration: 0.5,
//		    stagger: 0.1,
//		    ease: "power1.inOut"
//		    // you can use any other tweening properties here too, like onComplete, onUpdate, delay, etc.
//		});
//
//	});
//
//



		$('#categories-navigation a').on('click', function(e) {
			e.preventDefault();

			$('#categories-navigation a').removeClass('current');
			var el = $(this)

			var categoryID = $(this).data('category_id');
			var count = "";

			if (categoryID == "all"){
				gsap.to('#word-grid-wrapper', {duration:.6, opacity: 0, ease: Power4.easeOut, onComplete: showAllWorks});
			} else {
				gsap.to('#word-grid-wrapper', {duration:.6, opacity: 0, ease: Power4.easeOut, onComplete: filterWorks});
			}
			function showAllWorks(){
				el.addClass('current');
				$('#work-grid .work-card').show().addClass('active');
				count = $('#work-grid .work-card:visible').length;
				gsap.to('#word-grid-wrapper', {duration:.6, opacity: 1, ease: Power4.easeOut});
				$('#count').html(count + ' results');
			}

			function filterWorks(){
				el.addClass('current');
				$('#work-grid .work-card').hide().removeClass('active');
				$('#work-grid .work-card[data-categories_ids~="'+categoryID+'"]').show().addClass('active');
				count = $('#work-grid .work-card:visible').length;
				gsap.to($('#word-grid-wrapper'), {duration:.6, opacity: 1, ease: Power4.easeOut});
				$('#count').html(count + ' results');
			}


		});


	}

	function initExpertise(){
		AnimateExpertiseHero();
		animateSVGcards();
		initExpertiseCarousel();
	}

	function initAbout(){
		animateIllustrations();
	}

	function initContact(){
	}
	function initCareers(){
		initCareerForms();
	}


// After your content has changed...

	function initCasestudy(){
		initSlider();
		initRelatedSlider();
		if(!isMobile){
			initCaseStudyVideos();
		}
	}


	function switchCaseStudyStyle(container){

		ScrollTrigger.create({
			trigger: '.section-cs-hero',
			start: "bottom top",
			onEnterBack: () => setPageStyle(container),
			onLeave: () => clearStyle(),

		});
	}

	function clearStyle(){

		console.log('clear');

		bgColor = '#f4f4f4';
		textColor = '#111111';
		bgFooterColor = '#f4f4f4';
		textFooterColor = '#111111';
		textHighlightColor = '#ee2140';
		bgInputColor = '#ffffff';


		gsap.to("body", {duration: .6, css: {
				'--text-color': textColor,
				'--bg-color' : bgColor,
				'--text-highlight' : textHighlightColor,
				'--bg-input' : bgInputColor,
				'--bg-footer' : bgFooterColor,
				'--text-footer' : textFooterColor
			}
		});

	}
	/*************************************************************************************************************************************

	 PAGE ANIMATIONS

	 *************************************************************************************************************************************/

	function switchTheme(trigger,theme){

		ScrollTrigger.create({
			trigger: trigger,
			toggleClass: 'active',
			start: "top center",
			end: "bottom center",
			onEnter: () => toggleBodyClass(theme),
			onLeave: () => toggleBodyClass(theme),
		});
	}

	function toggleBodyClass(theme) {
		$('body').toggleClass(theme)
		console.log('switch theme');
	};


	var bgColor, textColor, bgFooterColor, textFooterColor, textHighlightColor, bgInputColor;


	function setPageStyle(container){
		el = $(container);

		bgColor = el.data('bgcolor');
		textColor = el.data('textcolor');
		bgFooterColor = el.data('bgfooter');
		textFooterColor = el.data('textfooter');
		textHighlightColor = el.data('texthighlight');
		bgInputColor = el.data('bginput');


		gsap.to("body", {duration: .6, css: {
				'--text-color': textColor,
				'--bg-color' : bgColor,
				'--text-highlight' : textHighlightColor,
				'--bg-input' : bgInputColor,
				'--bg-footer' : bgFooterColor,
				'--text-footer' : textFooterColor
			}
		});

	}


	function animateNavigation(){

		var tlNavigation = gsap.timeline({delay:.3});

		tlNavigation.from($('#main-logo'), {
			duration:.6,
			y: 100,
			autoAlpha: 0,
			ease: Power4.easeOut
		});
		tlNavigation.from($('#menu-main li a'), {
			duration:.6,
			y: 100,
			autoAlpha: 0,
			stagger: .1,
			ease: Power4.easeOut
		},'-=.6');
	}


	function initPageAnimations(){

		/** Basic Reveal Animation */
		document.fonts.ready.then(function () {

			var theStart = "top bottom+=40px";

			if(isMobile){
				theStart = "top bottom+=300px";
			}


			/* Animate Headers */

			var header = $('.animation-header');

			var headerchildSplit = new SplitText(header, {
				type: "words,lines",
				linesClass: "split-child"
			});
			var headerparentSplit = new SplitText(header, {
				type: "words,lines",
				linesClass: "split-parent"
			});

			gsap.from(headerchildSplit.words, {
				duration: 1.5,
				yPercent: 100,
				stagger: .1,
				ease: "power4",
				delay: 0
			});
			/*
			gsap.from('.section-hero', {
				duration: 1.5,
				y: 400,
				ease: "power4",
				delay: 0
			});
*/



			/* Animate About Illustrations */

			gsap.utils.toArray(".animation-draw svg").forEach(draw => {

				var tl = gsap.timeline({
					scrollTrigger: {
						trigger: draw,
						start: "top 90%",
						toggleActions: "play none none reverse",
					}
				});

				tl.from($('.animate-line',draw), {
					duration:.6,
					drawSVG: 0,
					stagger: .2,
					ease: "power4"
				});

			});


			/* Animate UI Elements */

			gsap.utils.toArray(".animation-reveal").forEach(reveal => {

				var tl = gsap.timeline({
					scrollTrigger: {
						trigger: reveal,
						start: theStart,
						toggleActions: "play none none reverse",
						markers: false
					}
				});

				tl.from(reveal, {
					duration: 1,
					y: 200,
					autoAlpha: 0,
					ease: "power4"
				});

			});


			/* Animate H2 Titles */

			gsap.utils.toArray(".animation-mask").forEach(mask => {


				var h2childSplit = new SplitText(mask, {
					type: "words,lines",
					linesClass: "split-child"
				});
				var h2parentSplit = new SplitText(mask, {
					type: "words,lines",
					linesClass: "split-parent"
				});


				var tl = gsap.timeline({
					scrollTrigger: {
						trigger: mask,
						start: theStart,
						toggleActions: "play none none reverse",
						markers: false
					}
				});

				tl.from(h2childSplit.words, {
					duration: 1.5,
					yPercent: 100,
					stagger: .1,
					ease: "power4"
				});



			});

			/* Animate Meta Divs */

			gsap.utils.toArray(".animation-meta").forEach(meta => {

				var metaLine = $('.line', meta);
				var metaCol = $('.col', meta);

				var tl = gsap.timeline({
					scrollTrigger: {
						trigger: meta,
						start: theStart,
						toggleActions: "play none none reverse",
						markers: false
					}
				});

				tl.from(metaLine, {
					duration: .6,
					width: 0,
					ease: Power4.easeOut,
					clearProps: "width" // note: "scale" (or any transform-related property) clears all transforms

				});

				tl.from(metaCol, {
					duration: .6,
					y: 100,
					autoAlpha:0,
					ease: Power4.easeOut,
					stagger: 0.2
				}, "-=.5");



			});
		});

	}

	function killAllScrollTrigger(){
		let Alltrigger = ScrollTrigger.getAll()
		for (let i = 0; i < Alltrigger.length; i++) {
			Alltrigger[i].kill(true)
		}
	}

	/*************************************************************************************************************************************

	 BARBA.JS

	 *************************************************************************************************************************************/

	barba.init(

		{


			cacheIgnore: true,
			timeout: 0,
			sync: false,
			views: [
				{
					namespace: 'home',
					async beforeEnter(data) {
						initHome();
					},
					beforeLeave(data) {
						$(document).off('mousemove');
						//playerReel.destroy();
					}
				}
			],
			transitions: [
				{
					sync: false,
					async once(data) {
						loadingAnimation(data);
					},
					async beforeOnce(data) {
					},
					async leave(data) {
						var done = this.async();
						gsap.to(data.current.container,
							{
								duration: 0.4,
								autoAlpha: 0,
								y:  -100,
								ease: Power4.easeIn,
								force3D:true,
								clearProps: "y",
								onComplete: done
							});


					},
					async beforeLeave(data) {

					},
					afterLeave() {
						//killAllScrollTrigger();
						$('video').remove();
						//$('#section-home-video').remove();
					},
					async enter(data) {
						gsap.to(data.next.container,
							{
								duration: 2,
								autoAlpha: 1,
								y: 0,
								force3D:true,
								clearProps: "y",
								ease: Power4.easeOut
							});


					},
					async beforeEnter(data) {
						init(data.next.container);
					},
				}

			]
		});


	barba.hooks.afterLeave((data) => {
		// Set <body> classes for "next" page
		var nextHtml = data.next.html;
		var response = nextHtml.replace(/(<\/?)body( .+?)?>/gi, '$1notbody$2>', nextHtml)
		var bodyClasses = $(response).filter('notbody').attr('class')
		$("body").attr("class", bodyClasses);
	});



	function addCurrentMenuClass(){

		var url = $(location).attr('href').replace(/\/+$/,''),
			parts = url.split("/"),
			last_part = parts[parts.length-1];

		//		console.log(last_part);

		$("#menu-main li a").removeClass('current');
		$("#menu-main li a").each(function( index ) {

			if($(this).attr('href').includes(last_part) && last_part != '/' && last_part != 'signaturecreative.com'&& last_part != '2021.signaturecreative.com') {
				$(this).addClass('current');
			}
		});

	}






	/*************************************************************************************************************************************

	 Mobile Navigation

	 *************************************************************************************************************************************/


	$('#mobile-menu-icon').on('click', function() {
		showMobileNav();

	});

	$('.navigation-close').on('click', function() {
		showMobileNav();
	});


	function hideMobileNav() {
		if (isNavActive == true) {
			isNavActive = false;
			$('body').removeClass('navigation-open');
			//console.log(isNavActive);
			$('#main-header').removeClass('active');
			$('#mobile-navigation').removeClass('active');
			$('#mobile-menu-icon').removeClass('is-active');


			gsap.to('#mobile-navigation', {
				duration:.6,
				y: -100,
				autoAlpha: 0,
				ease: Power4.easeOut
			});

		}

	}



	function showMobileNav() {
		if (isNavActive == false) {
			isNavActive = true;
			$('body').addClass('navigation-open');
			$('#mobile-menu-icon').addClass('is-active');
			$('#main-header').addClass('active');
			$('#mobile-navigation').addClass('active').css('padding-top', navbarHeight + 'px');


			var tlMobileNavigation = gsap.timeline();

			tlMobileNavigation.to('#mobile-navigation', {
				duration:.6,
				y: 0,
				autoAlpha: 1,
				ease: Power4.easeOut
			});
			tlMobileNavigation.from('#mobile-navigation .main-menu li', {
				duration:.6,
				y: 100,
				autoAlpha: 0,
				stagger: .1,
				ease: Power4.easeOut
			},'-=.6');



			//console.log(isNavActive);
		} else {
			hideMobileNav();
		}



	}


	/*************************************************************************************************************************************

	 QUIZ

	 *************************************************************************************************************************************/
	var answersArr = [];
	var matchArray = [];
	var totalQuestions;
	var currentQuestionID = '';

	function initQuizz(){

		$('#btn-start_quiz').on('click', function(e) {
			e.preventDefault();
			startQuiz();
		});
		$('.btn-quiz-back').on('click', function(e) {
			e.preventDefault();
			previousQuestion(currentQuestionID);
		});

		$('#quiz-btn-close').on('click', function(e) {
			e.preventDefault();
			closeQuiz();
		});

		$('.quiz-answers a').on('click', function(e) {
			e.preventDefault();
			selectAnswer($(this));
		});

		$('#view-results').on('click', function(e) {
			e.preventDefault();
			viewResults();
		});
		$('#reset-quiz a').on('click', function(e) {
			e.preventDefault();
			resetQuiz();
		});

		totalQuestions = $('.quiz-slide').length;


	}


	//console.log(totalQuestions);


	function startQuiz() {
		//console.log('quiz starts!');
		$('body').addClass('active');
		$('#quiz-wrapper').fadeIn();
		$('#quiz-wrapper #quiz-1').addClass('active');

		nextQuestion(1,'start');
//		gsap.to('#quiz-wrapper #quiz-1', {duration: .6, autoAlpha: 1, ease:Power4.easeOut});
//		gsap.to('#quiz-wrapper #quiz-1 .quiz-image', {duration: .6, autoAlpha: 1,ease:Power4.easeOut}, '-=.6');
//		gsap.from('#quiz-wrapper #quiz-1 .quiz-content', {duration: .6, autoAlpha: 0,y: 150, ease:Power4.easeOut}, '-=.6');
//
//

		currentQuestionID = 1;
	}

	function closeQuiz() {
		//console.log('quiz starts!');
		$('body').removeClass('active');
		$('#quiz-wrapper').fadeOut();
		$('#quiz-message,#quiz-btn-close').removeClass('active');
		$('#quiz-message-copy').html('');
	}


	function resetQuiz() {
		$('.quiz-answers a').removeClass('active');
		answersArr = [];
		matchArray = [];
		$('#quiz-message').html('');
	}

	function selectAnswer(answer) {

		currentQuestionID = answer.data('questionid');
		var answerID = answer.attr('id');
		var match = answer.data('match');
		var answer_obj = {};

		answer_obj['question'] = currentQuestionID;
		answer_obj['answer'] = answerID;
		answer_obj['match'] = match;

		if(answersArr.some(code => code.question === currentQuestionID)){
			answersArr[currentQuestionID-1] = answer_obj;
		} else {
			answersArr.push(answer_obj);
		}

		answer.closest('.quiz-answers').find('a').removeClass('active');
		answer.addClass('active');

		if(currentQuestionID < totalQuestions){
			nextQuestion(currentQuestionID,'next');
		} else {
			$('#quiz-'+currentQuestionID).removeClass('active');
			viewResults();
		}
	}





	function nextQuestion(ID, direction){


		if (direction === 'next'){
			console.log('next');
			currentQuestionID = ID+1;
		} else if (direction === 'previous'){
			console.log('previous');
			currentQuestionID = ID-1;
		} else if (direction === 'start'){
			console.log('start');
			currentQuestionID = ID;
		}

		/* Leaving Slide */
		if (direction != 'start'){
			var leavingSlide = gsap.timeline();

			var leavingQuiz = '#quiz-'+ID;
			var leavingQuizQuestion = $(leavingQuiz+ ' h2');
			var leavingQuizAnswers = $(leavingQuiz+ ' .quiz-answers .quiz-answer');
			var leavingQuizBgImage = $(leavingQuiz+ ' .quiz-image');
			var leavingQuizContent = $(leavingQuiz+ ' .quiz-content');

			$(leavingQuiz).removeClass('active');

			leavingSlide.to(leavingQuizContent, {duration: .6, autoAlpha: 0,y: -100, ease:Power4.easeOut});
			leavingSlide.to(leavingQuiz, {duration: .6, autoAlpha: 0,ease:Power4.easeOut}, '-=.3');
			leavingSlide.to(leavingQuizBgImage, {duration: 1, autoAlpha: 0,ease:Power4.easeOut}, '-=1');
		}
		/* Entering Slide */


		var enteringSlide = gsap.timeline({delay: .6});

		var enteringQuiz = '#quiz-'+currentQuestionID;
		var enteringQuizQuestion = $(enteringQuiz+ ' h2');
		var enteringQuizAnswers = $(enteringQuiz+ ' .quiz-answers .quiz-answer');
		var enteringQuizBgImage = $(enteringQuiz+ ' .quiz-image');
		var enteringQuizContent = $(enteringQuiz+ ' .quiz-content');
		var enteringQuizMeta = $(enteringQuiz+ ' .quiz-content .col');
		var enteringQuizMetaLine = $(enteringQuiz+ ' .quiz-content .quiz-header-line');

		$(enteringQuiz).addClass('active');

		console.log(enteringQuiz);

		var enteringQuizchildSplit = new SplitText(enteringQuizQuestion, {
			type: "words,lines",
			linesClass: "split-child"
		});
		var enteringQuizparentSplit = new SplitText(enteringQuizQuestion, {
			type: "words,lines",
			linesClass: "split-parent"
		});

		enteringSlide.to(enteringQuiz, {duration: .6, autoAlpha: 1,ease:Power4.easeOut});
		enteringSlide.to(enteringQuizBgImage, {duration: .6, autoAlpha: 1,ease:Power4.easeOut}, '-=.6');
		enteringSlide.to(enteringQuizContent, {duration: .6, autoAlpha: 1,y: 0, ease:Power4.easeOut}, '-=.6');
		enteringSlide.to(enteringQuizMetaLine, {duration: .8, width:'100%', ease:Power4.easeOut}, '-=.4');
		enteringSlide.from(enteringQuizMeta, {duration: .8, autoAlpha: 0,y: 20, stagger: 0.2, ease:Power4.easeOut}, '-=.6');
		enteringSlide.from(enteringQuizchildSplit.words, {
			duration: .6,
			yPercent: 100,
			stagger: .05,
			ease: "power4",
			delay: 0
		},'-=.7');
		enteringSlide.from(enteringQuizAnswers, {duration: .6, autoAlpha: 0,y: 100, stagger: .03, ease:Power4.easeOut},'-=.8');

	}

	function previousQuestion(ID){
		nextQuestion(ID, 'previous');

	}


	function viewResults() {
		var arrayLength = answersArr.length;
		for (var i = 0; i < arrayLength; i++) {
			var tempMatchArr = (answersArr[i].match).split(',');
			//console.log(tempMatchArr);

			var arrayLength2 = tempMatchArr.length;
			for (var j = 0; j < arrayLength2; j++) {
				if (tempMatchArr[j]) {
					matchArray.push(tempMatchArr[j])
				}
			}
		}
		//console.log(matchArray);
		var bestMatch = mode(matchArray);
		console.log('The Best Match is: ' + bestMatch);
		$('#quiz-message,#quiz-btn-close').addClass('active');
		$('#quiz-message-copy').html('The Best Match is: ' + bestMatch);
	}

	function mode(arr){
		return arr.sort((a,b) =>
			arr.filter(v => v===a).length
			- arr.filter(v => v===b).length
		).pop();
	}




	/*************************************************************************************************************************************

	 NAVIGATION

	 *************************************************************************************************************************************/


	function showHeader(){
		$('#main-header').removeClass('nav-up').addClass('nav-down');
	}

	function autoHideHeader() {
		//console.log(windowWidth);
		currentTop = $(window).scrollTop();


		if( currentTop > 100){
			//$('#main-header').addClass('active');
			if (previousTop - currentTop > scrollDelta) {
				//if scrolling up...
				$('#main-header').removeClass('nav-up').addClass('nav-down');
			} else if (currentTop - previousTop > scrollDelta && currentTop > scrollOffset) {
				//if scrolling down...
				$('#main-header').removeClass('nav-down').addClass('nav-up');
			}

		} else {
			//$('#main-header').removeClass('active');
		}

		previousTop = currentTop;
		scrolling = false;


	}

	$(window).on('scroll', function() {
		if (!scrolling) {
			scrolling = true;
			(!window.requestAnimationFrame)
				? setTimeout(autoHideHeader, 250)
				: requestAnimationFrame(autoHideHeader);
		}
	});




	// Button Back


	$(document).on('click', '.btn-back', function(e) {
		e.preventDefault();
		parent.history.back();
		//$.mobile.back();
	});

	/*************************************************************************************************************************************

	 PAGE HOME

	 *************************************************************************************************************************************/


	/* VIDEO REEL */

	/** Show mouse cursor whn video enters full screen mode */

//document.addEventListener('fullscreenchange', (event) => {
//  if (document.fullscreenElement) {
//	$('body').addClass('fullscreen');
//  } else {
//	$('body').removeClass('fullscreen');
//  }
//});
//

	$(document).on('fullscreenchange webkitfullscreenchange mozfullscreenchange msfullscreenchange', function(e) {
		if (document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement) {
			$('body').addClass('fullscreen');
			console.log('enter full screen mode');
		} else {
			$('body').removeClass('fullscreen');
			console.log('leave full screen mode');
		}

	});



	function initTooltip() {

	}



	var isReelPlaying = false;
	var playerReel;
	var playerReelPreview;


	function initReel(){

		playerReel = new Plyr('#video-reel',{
			controls,
			resetOnEnd: true,
			clickToPlay: true,
			playsinline: false
		});

		playerReelPreview = new Plyr('#video-reel-preview',{
			controls: [''],
			clickToPlay: false,
			autoplay: true,
			muted: true,
			autopause: false
		});

		playerReelPreview.on('ready', event => {
			if(!playerReelPreview.playing){
				playerReelPreview.play();
			}
		});


		playerReel.on('pause', event => {
			pauseReel(playerReel);
		});

		playerReel.on('play', event => {
			playReel(playerReel);
		});

		playerReel.on('ended', event => {
			stopReel(playerReel);
		});


		var tlPlay = gsap.timeline({paused: true});

		tlPlay.to("#icon-video-play svg path,#icon-video-play svg line,#icon-video-play svg polygon", {duration: .6, autoAlpha: 0, drawSVG: 1, ease:Power4.easeIn});

		tlPlay.from("#icon-video-pause svg path,#icon-video-pause svg line,#icon-video-pause svg polygon", {duration: .6,  autoAlpha: 0, drawSVG: 0, ease:Power4.easeIn});


		$('#video-reel-preview-wrapper').on('click', function(){
			console.log('click');
			if(playerReel.playing){
				playerReel.pause();
			}  else {
				playerReel.play();
			}
		});

		function playReel(playerReel){

			gsap.to("body", {duration: .6, css: {
					'--text-color': '#ffffff',
					'--bg-color' : '#171717',
					'--text-highlight' : '#F17561',
					'--bg-input' : '#333',
					'--bg-footer' : '#171717',
					'--text-footer' : '#ffffff'
				}
			});
			gsap.to('#video-reel-preview-wrapper', { duration:.3,autoAlpha:0 ,ease:Power4.easeOut});

			tlPlay.play();
			console.log('video playing');


			ScrollTrigger.create({
				trigger: '#section-home-video',
				start: "center top+=200px",
				onEnter: () => stopReel(playerReel)
			});

		}

		function pauseReel(playerReel){
			tlPlay.reverse();
			console.log('video paused');

		}

		function stopReel(playerReel){
			console.log('video stopped');
			gsap.to("body", {duration: .6, css: {
					'--text-color': textColor,
					'--bg-color' : bgColor,
					'--text-highlight' : textHighlightColor,
					'--bg-input' : bgInputColor,
					'--bg-footer' : bgFooterColor,
					'--text-footer' : textFooterColor
				}
			});

			gsap.to('#video-reel-preview-wrapper', { duration:.3,autoAlpha:1 ,ease:Power4.easeOut});
			playerReel.stop();
			playerReelPreview.currentTime = 0;
			playerReelPreview.play();
		}


	}




	const controls = `
<div class="plyr__controls-wrapper">
	<div class="plyr__controls">
		<div class="plyr__controls-inner">
			<div class="videoplayer-left">
				 <button type="button" class="plyr__control" aria-label="Play, {title}" data-plyr="play">
				        <svg class="icon--pressed" role="presentation"><use xlink:href="#plyr-pause"></use></svg>
			        <svg class="icon--not-pressed" role="presentation"><use xlink:href="#plyr-play"></use></svg>
			    </button>
			</div>
			<div class="videoplayer-center">
			    <div class="plyr__progress">
			        <input class="plyr__progress-input" data-plyr="seek" type="range" min="0" max="100" step="0.01" value="0" aria-label="Seek">
			        <progress class="plyr__progress__buffer" min="0" max="100" value="0">% buffered</progress>
			    </div>
		    </div>
			<div class="videoplayer-right">
			    <button type="button" class="plyr__control" aria-label="Mute" data-plyr="mute">
			        <svg class="icon--pressed" role="presentation"><use xlink:href="#plyr-muted"></use></svg>
			        <svg class="icon--not-pressed" role="presentation"><use xlink:href="#plyr-volume"></use></svg>
			    </button>
			
			    <button type="button" class="plyr__control" data-plyr="fullscreen">
			        <svg class="icon--pressed" role="presentation"><use xlink:href="#plyr-exit-fullscreen"></use></svg>
			        <svg class="icon--not-pressed" role="presentation"><use xlink:href="#plyr-enter-fullscreen"></use></svg>
			    </button>
			</div>
		</div>
	</div>
</div>
`;





	/*************************************************************************************************************************************

	 BLOTTER

	 *************************************************************************************************************************************/

	function loadBlotter(){

		const body = document.body;
		const docEl = document.documentElement;

		const MathUtils = {
			lineEq: (y2, y1, x2, x1, currentVal) => {
				// y = mx + b
				var m = (y2 - y1) / (x2 - x1), b = y1 - m * x1;
				return m * currentVal + b;
			},
			lerp: (a, b, n) =>  (1 - n) * a + n * b,
			distance: (x1, x2, y1, y2) => {
				var a = x1 - x2;
				var b = y1 - y2;
				return Math.hypot(a,b);
			}
		};

		let winsize;
		const calcWinsize = () => winsize = {width: window.innerWidth, height: window.innerHeight};
		calcWinsize();
		window.addEventListener('resize', calcWinsize);

		const getMousePos = (ev) => {
			let posx = 0;
			let posy = 0;
			if (!ev) ev = window.event;
			if (ev.pageX || ev.pageY) {
				posx = ev.pageX;
				posy = ev.pageY;
			}
			else if (ev.clientX || ev.clientY) 	{
				posx = ev.clientX + body.scrollLeft + docEl.scrollLeft;
				posy = ev.clientY + body.scrollTop + docEl.scrollTop;
			}
			return {x: posx, y: posy};
		}

		let mousePos = {x: winsize.width/2, y: winsize.height/2};
		window.addEventListener('mousemove', ev => mousePos = getMousePos(ev));


		const elem = document.getElementById('section-home-blotter');
		const textEl = elem.querySelector('span.content__text-inner');


		theTextColor = $('.page-wrapper').data('texthighlight');

		const createBlotterText = () => {
			const text = new Blotter.Text(textEl.innerHTML, {
				family : "'Beatrice',sans-serif",
				weight: 900,
				size : 200,
				paddingLeft: 100,
				paddingRight: 100,
				paddingTop: 100,
				paddingBottom: 100,
				fill : '#ffffff'
			});
			elem.removeChild(textEl);

			const material = new Blotter.LiquidDistortMaterial();
			material.uniforms.uSpeed.value = 1;
			material.uniforms.uVolatility.value = 0.1;
			material.uniforms.uSeed.value = 0.1;
			const blotter = new Blotter(material, {texts: text});
			const scope = blotter.forText(text);
			scope.appendTo(elem);

			let lastMousePosition = {x: winsize.width/2, y: winsize.height/2};
			let volatility = 0;

			const render = () => {
				const docScrolls = {left : body.scrollLeft + docEl.scrollLeft, top : body.scrollTop + docEl.scrollTop};
				const relmousepos = {x : mousePos.x - docScrolls.left, y : mousePos.y - docScrolls.top };
				const mouseDistance = MathUtils.distance(lastMousePosition.x, relmousepos.x, lastMousePosition.y, relmousepos.y);

				volatility = MathUtils.lerp(volatility, Math.min(MathUtils.lineEq(0.9, 0, 100, 0, mouseDistance),0.9), 0.05);
				material.uniforms.uVolatility.value = volatility;


				lastMousePosition = {x: relmousepos.x, y: relmousepos.y};
				requestAnimationFrame(render);
			}
			requestAnimationFrame(render);
		};

		createBlotterText();

	}


	/*************************************************************************************************************************************

	 CASE STUDIES

	 *************************************************************************************************************************************/


	function lazyLoadImages(){
		lazyload();
	}
//	function lazyLoadImages(){
//
//		ScrollTrigger.config({ limitCallbacks: true });
//
//		gsap.utils.toArray(".lazy").forEach(image => {
//
//			let newSRC = image.dataset.src,
//				  newImage = document.createElement("img"),
//
//			loadImage = () => {
//				newImage.onload = () => {
//					newImage.onload = null; // avoid recursion
//					newImage.src = image.src; // swap the src
//					image.src = newSRC;
//					// place the low-res version on TOP and then fade it out.
//					gsap.set(newImage, {
//						position: "absolute",
//						top: image.offsetTop,
//						left: image.offsetLeft,
//						width: image.offsetWidth,
//						height: image.offsetHeight
//					});
//					image.parentNode.appendChild(newImage);
//					gsap.to(newImage, {
//						opacity: 0,
//						onComplete: () => newImage.parentNode.removeChild(newImage)
//					});
//					st && st.kill();
//				}
//				newImage.src = newSRC;
//			},
//
//			st = ScrollTrigger.create({
//				trigger: image,
//				start: "-50% bottom",
//				onEnter: loadImage,
//				onEnterBack: loadImage // make sure it works in either direction
//			});
//		});
//	}




	function initSlider(){

		var $slider;

		if (!$('.slider').length) return;
		destroySlider($slider);

		if(isMobile){
			$slider =  $('.slider').flickity({
				cellAlign: 'center',
				prevNextButtons: false,
				pageDots: true,
				imagesLoaded: true
			});
		} else {
			$slider =  $('.slider').flickity({
				cellAlign: 'center',
				freeScroll : false,
				contain: true,
				prevNextButtons: true,
				pageDots: true,
				imagesLoaded: true
			});
		}
	}

	function initRelatedSlider(){

		if (!$('#related-cs').length) return;
		var $relatedSlider;

		if(windowWidth <= 536){
			$relatedSlider =  $('#related-cs').flickity({
				cellAlign: 'center',
				prevNextButtons: false,
				pageDots: true,
				imagesLoaded: true
			});
		} else {
			if (!$relatedSlider || typeof $relatedSlider.data('flickity') === 'undefined') return;
			$relatedSlider.off('scroll.flickity').flickity('destroy');
		}
	}

	function destroySlider($slider){
		if (!$slider || typeof $slider.data('flickity') === 'undefined') return;
		$slider.off('scroll.flickity').flickity('destroy');
	}









	function initCaseStudyVideos(){

		/** Tooltip */


		var $tooltip = '#tooltip',
			$video = $(".section-cs-video-controls");

		if (!$tooltip.length) return;

		function moveBox(e) {
			if (!$tooltip.length) return;
			gsap.to($tooltip,{ duration:.15, left: e.pageX-60, top: e.pageY-60});
		}
		function hideBox(e) {
			if (!$tooltip.length) return;
			gsap.to($tooltip, { duration:.6, scale:0.1,opacity:0, ease:Power4.easeOut});
		}
		function showBox(e) {
			if (!$tooltip.length) return;
			gsap.to($tooltip, { duration:.6,scale:1,opacity:1 ,ease:Elastic.easeOut.config(1.1, 0.4)});
		}


		$(document).on('mousemove', moveBox);
		$video.on('mouseover', showBox);
		$video.on('mouseleave', hideBox);

		$(document).on('mouseover', '.plyr__controls', hideBox);


		$( ".section-cs-video-controls .js-player" ).each(function() {

			var workVideoPlayer = new Plyr($(this),{
				controls,
				resetOnEnd: true,
				clickToPlay: true,
				playsinline: false
			});

			workVideoPlayer.on('pause', event => {
				pauseReel(workVideoPlayer);
			});

			workVideoPlayer.on('play', event => {
				playReel(workVideoPlayer);
			});

			workVideoPlayer.on('ended', event => {
				stopReel(workVideoPlayer);
			});

			ScrollTrigger.create({
				trigger: $(this),
				start: "top bottom",
				onLeave: () => stopReel(workVideoPlayer)
			});


		});

		/** Icons Animation */

		var tlPlay = gsap.timeline({paused: true});
		tlPlay.to("#icon-video-play svg path,#icon-video-play svg line,#icon-video-play svg polygon", {duration: .6, autoAlpha: 0, drawSVG: 1, ease:Power4.easeIn});
		tlPlay.from("#icon-video-pause svg path,#icon-video-pause svg line,#icon-video-pause svg polygon", {duration: .6,  autoAlpha: 0, drawSVG: 0, ease:Power4.easeIn}, "-=.4");


		function playReel(workVideoPlayer){

			gsap.to("body", {duration: .6, css: {
					'--text-color': '#ffffff',
					'--bg-color' : '#171717',
					'--text-highlight' : '#F17561',
					'--bg-input' : '#333',
					'--bg-footer' : '#171717',
					'--text-footer' : '#ffffff'
				}
			});

			tlPlay.play();
			//workVideoPlayer.play();
			console.log('playing');

		}

		function pauseReel(workVideoPlayer){
			gsap.to("body", {duration: .6, css: {
					'--text-color': textColor,
					'--bg-color' : bgColor,
					'--text-highlight' : textHighlightColor,
					'--bg-input' : bgInputColor,
					'--bg-footer' : bgFooterColor,
					'--text-footer' : textFooterColor
				}
			});
			tlPlay.reverse();
			//workVideoPlayer.pause();
			console.log('paused');

		}


		function stopReel(workVideoPlayer){
			console.log('video stopped');
			gsap.to("body", {duration: .6, css: {
					'--text-color': textColor,
					'--bg-color' : bgColor,
					'--text-highlight' : textHighlightColor,
					'--bg-input' : bgInputColor,
					'--bg-footer' : bgFooterColor,
					'--text-footer' : textFooterColor
				}
			});

			workVideoPlayer.stop();
		}


	}

	/*************************************************************************************************************************************

	 PAGE EXPERTISE

	 *************************************************************************************************************************************/


	function AnimateExpertiseHero(){

		var vsOpts = {
			slides: document.querySelectorAll('.v-slide'),
			list: document.querySelector('.v-slides'),
			duration: 0.3,
			lineHeight: lineHeightText
		}

		var vSlide = gsap.timeline({
			paused: true,
			repeat: -1
		});

		vsOpts.slides.forEach(function(slide, i) {
			// Create a label
			let label = "slide" + i;
			vSlide.add(label);

			let letters = new SplitText(slide, {type:"chars"}).chars;

			// Move the whole word
			if(i > 0) {
				vSlide.to(vsOpts.list, {
					duration: vsOpts.duration,
					y: i * -1 * vsOpts.lineHeight
				}, label);

				// Move each letter
				vSlide.from(letters, {
					duration: vsOpts.duration,
					opacity: 0,
					y: 100,
					stagger: vsOpts.duration / 10
				}, label);
			}

			if(i < vsOpts.slides.length - 1) {
				vSlide.to(letters, {
					duration: vsOpts.duration,
					opacity:0,
					y: -100,
					stagger: vsOpts.duration / 10
				}, "+=1");
			}
		})

		gsap.from("#section-expertise-hero h1", {duration:.6, y: 200, autoAlpha: 0, delay:.6, ease:Power4.easeOut, onComplete:function(){}});

		vSlide.play();
		initTextCarousel();

	}



	/* text Carousel */

	function initTextCarousel(){

		function marqueeFromLeft(el, time){
			r = 100;
			adjustJank = 4; // Set this to 0 to see the jank I'm talking about ... this just adds to the distance animated to smooth out the seam

			// Set up for what appears to be an seamless stream of text
			var obj = el;
			var d = obj.outerWidth();
			//obj.clone().appendTo( obj.parent() );
			obj.parent().parent().outerWidth( d );

			var t = time;
			gsap.set(obj.parent(),{x:-d})

			gsap.to(
				obj.parent(),
				{
					duration: t,
					x: "+="+(d+adjustJank),
					ease: Linear.easeNone,
					repeat: -1,
				}
			);
		}
		function marqueeFromRight(el, time){
			r = 100;
			adjustJank = 4; // Set this to 0 to see the jank I'm talking about ... this just adds to the distance animated to smooth out the seam

			// Set up for what appears to be an seamless stream of text
			var obj = el;
			var d = obj.outerWidth();
			//obj.clone().appendTo( obj.parent() );
			obj.parent().parent().outerWidth( d );

			var t = time;


			gsap.to(
				obj.parent(),
				{
					duration: t,
					x: "-="+(d+adjustJank),
					ease: Linear.easeNone,
					repeat: -1,
				}
			);


		}


		marqueeFromRight($('#marquee1 .box'), 16);
		marqueeFromRight($('#marquee2 .box'), 18);
		marqueeFromRight($('#marquee3 .box'), 8);

	}



	/*************************************************************************************************************************************

	 EXPERTISE CARDS

	 *************************************************************************************************************************************/

	function selectCard(card){
		if($(card).hasClass('active')){
			var cardId = $(card).attr('id');
			closeCard(cardId);

		} else {
			var cardId = $('.card.active').attr('id');
			if (cardId){
				closeCard(cardId);
			}
			$(card).addClass('active');
		}
	}


	function closeCard(cardId){
		console.log('id: ' + cardId);
		$('#'+cardId).removeClass('active');
		gsap.from("#"+cardId+" .card-icon circle, #"+cardId+" .card-icon path, #"+cardId+" .card-icon line, #"+cardId+" .card-icon polyline, #"+cardId+" .card-icon polygon", {duration:.6,stagger: 0.1, drawSVG: 0, ease: "power4", delay:.3});

	}


	/*************************************************************************************************************************************

	 CAROUSELS

	 *************************************************************************************************************************************/



	var carousel, cardsCount, cardWidth, totalWidth;

	function initExpertiseCarousel(){
		var $carousel = $('#collaborate-carousel');

		if( windowWidth > 536){
			$carousel.flickity({
				cellAlign: 'left',
				freeScroll : true,
				freeScrollFriction: 0.06,
				wrapAround: true,
				//contain: true,
				prevNextButtons: true,
				pageDots: true
			});
		} else {
			$carousel.flickity({
				cellAlign: 'left',
				prevNextButtons: false,
				pageDots: false
			});
		}

		$carousel.on( 'staticClick.flickity', function( event, pointer, cellElement, cellIndex ) {
			if ( !cellElement ) { return; }
			selectCard(cellElement);
		});



	}
	/*************************************************************************************************************************************

	 CONTACT FORMS

	 *************************************************************************************************************************************/

/// * Init Form UI*///

	function formStyle(){
		if (!$('.form-row').length) return;
		$( ".form-row" ).each(function( index ) {

			var input = $(".input", this);
			var label = $(".label", this);
			var line  = $(".form-line", this);

			var labelAnimation = gsap.to(label, {
				duration: 0.18,
				paused: true,
				color: textHighlightColor,
				opacity: 0.3,
				scale: 0.75,
				yPercent: -65
			});

			var lineAnimation = gsap.to(line, {
				duration: 0.18,
				paused: true,
				autoAlpha: 1,
				scaleX: 1
			});

			input.on("focus", function(event) {
				lineAnimation.play();
				labelAnimation.play();
			});

			input.on("blur", function(event) {
				if (!input.val()) {
					labelAnimation.reverse();
				}

				lineAnimation.reverse();
			});

		});
	}

	function initContactForms(){

		/// * Validate Form *///
		if (!$('.contact-form').length) return;

		$('#page-contact .contact-form').validate({
			errorPlacement: function(error, element) {
				error.appendTo( element.parent().parent(".form-row") );
			},
			rules: {
				name: {
					required: true
				},
				email: {
					required: true,
					email: true
				},
				message: {
					required: true,
				}
			},
			messages: {
				name: 'Please enter Name.',
				email: {
					required: 'Please enter Email Address.',
					email: 'Please enter a valid Email Address.',
				},
				message: 'Please enter Message.'
			},
			submitHandler: function (form) {
				submitContactForm();
			}
		});

		$('#page-home .contact-form').validate({
			errorPlacement: function(error, element) {
				error.appendTo( element.parent().parent(".form-row") );
			},
			rules: {
				name: {
					required: true
				},
				email: {
					required: true,
					email: true
				},
				message: {
					required: true,
				}
			},
			messages: {
				name: 'Please enter Name.',
				email: {
					required: 'Please enter Email Address.',
					email: 'Please enter a valid Email Address.',
				},
				message: 'Please enter Message.'
			},
			submitHandler: function (form) {
				submitContactForm();
			}
		});

		$('#page-expertise .contact-form').validate({
			errorPlacement: function(error, element) {
				error.appendTo( element.parent().parent(".form-row") );
			},
			rules: {
				name: {
					required: true
				},
				email: {
					required: true,
					email: true
				},
				message: {
					required: true,
				}
			},
			messages: {
				name: 'Please enter Name.',
				email: {
					required: 'Please enter Email Address.',
					email: 'Please enter a valid Email Address.',
				},
				message: 'Please enter Message.'
			},
			submitHandler: function (form) {
				submitContactForm();
			}
		});

	}


	function submitContactForm(){
		// Initiate Variables With Form Content
		var name = $("#contact-name").val();
		var email = $("#contact-email").val();
		var message = $("#contact-message").val();


		$.ajax({
			type: "POST",
			url: "/wp-content/themes/signature/lib/js/form-process.php",
			data: "name=" + name + "&email=" + email + "&message=" + message,
			success : function(text){
				if (text == "success"){
					formContactSuccess();
				} else {
					console.log('error');
					$('#form-success-error').html('There was an error sending your message. Please try sending it again.');
				}
			}
		});
	}

	function formContactSuccess(){

		$("#contact-form")[0].reset();
		var validator = $('#contact-form').validate();
		validator.resetForm();
		$("#contact-form input, #contact-form textarea").blur();
		$('#form-success-message').html('Thank you, your message was sent.');
		console.log('success');
	}




	/*************************************************************************************************************************************

	 CONTACT FORMS

	 *************************************************************************************************************************************/

/// * Init Form UI*///

	function initCareerForms(){

		console.log('career');

/// * Validate Form *///

		$('#career-form').validate({
			errorPlacement: function(error, element) {
				error.appendTo( element.parent().parent(".form-row") );
			},
			rules: {
				lastname: {
					required: true
				},
				firstname: {
					required: true
				},
				email: {
					required: true,
					email: true
				},
				phone: {
					required: false,
				},
				linkedin: {
					required: false
				},
				portfolio: {
					required: false
				},
				message: {
					required: true,
				}
			},
			messages: {
				lastname: 'Please enter your last name.',
				firstname: 'Please enter your first name.',
				email: {
					required: 'Please enter email qddress.',
					email: 'Please enter a valid email address.',
				},
				phone: 'Please enter your phone number.',
				linkedin: 'Please enter your linkedin profile url.',
				portfolio: 'Please enter your portfolio url.',
				message: 'Please enter a message.'
			},
			submitHandler: function (form) {
				submitCareerForm();
			}
		});

	}


	function submitCareerForm(){
		// Initiate Variables With Form Content
		var lastname = $("#career-lastname").val();
		var firstname = $("#career-firstname").val();
		var email = $("#career-email").val();
		var phone = $("#career-phone").val();
		var linkedin = $("#career-linkedin").val();
		var portfolio = $("#career-portfolio").val();
		var jobid = $("#career-jobid").val();
		var message = $("#career-message").val();


		$.ajax({
			type: "POST",
			url: "/wp-content/themes/signature/lib/js/form-process-career.php",
			data: "lastname=" + lastname + "&firstname=" + firstname + "&email=" + email + "&phone=" + phone + "&linkedin=" + linkedin + "&portfolio=" + portfolio + "&jobid=" + jobid + "&message=" + message,
			success : function(text){
				if (text == "success"){
					formCareerSuccess();
				} else {
					console.log('error');
					$('#form-success-error').html('There was an error sending your message. Please try sending it again.');
				}
			}
		});
	}

	function formCareerSuccess(){
		$("#career-form")[0].reset();
		var validator = $('#career-form').validate();
		validator.resetForm();
		$("#career-form input, #career-form textarea").blur();
		$('#form-success-message').html('Thank you, your message was sent.');
		console.log('success');
	}





	/*************************************************************************************************************************************

	 ANIMATE ABOUT SVG

	 *************************************************************************************************************************************/


	function scrollToCareers(){
		if (window.location.href.indexOf("section-careers") > -1) {
			console.log('yes');
			document.getElementById("section-careers").scrollIntoView();
		}
	}




	function animateSVGcards(){
		var tlAnimateSvgCards = gsap.timeline({
			scrollTrigger: {
				trigger: "#collaborate-carousel",
				start: "top bottom-=100px",
				markers: false
			},
			delay:0
		});
//	tlAnimateSvgCards.from("#collaborate-wrapper .card", {duration:.4,stagger: 0.2,y:200, autoAlpha: 0});
		tlAnimateSvgCards.from(".card-icon circle, .card-icon path, .card-icon line, .card-icon polyline, .card-icon polygon", {duration:.4,stagger: 0.1, drawSVG: 0});
	}


	function animateIllustrations(){

		var tlAnimateSvgCollaborate = gsap.timeline({
			scrollTrigger: {
				trigger: "#svg-collaborate",
				start: "top bottom",
				markers: false
			},
			delay:0
		});

		tlAnimateSvgCollaborate.from(".circle-outlined", {duration:.9,stagger: 0.1, drawSVG: 0});
		tlAnimateSvgCollaborate.from(".svg-line", {duration:1.2,stagger: 0.2, drawSVG: 0,ease: "power4"}, "-=0.7");
		tlAnimateSvgCollaborate.from(".circle-full", {duration:1,autoAlpha: 0, ease: "power4"}, "-=0.5");


		var tlAnimateSvgExperience = gsap.timeline({
			scrollTrigger: {
				trigger: "#svg-experience",
				start: "top bottom",
				markers: false
			},
			delay:0
		});

		tlAnimateSvgExperience.from(".svg-experience-circle", {duration:.9, stagger: 0.1,  drawSVG: 0});


		var tlAnimateSvgInnovation = gsap.timeline({
			scrollTrigger: {
				trigger: "#svg-innovation",
				start: "top bottom",
				markers: false
			},
			delay:0
		});

		tlAnimateSvgInnovation.from("#bulb-top-outlined", {duration:.9, y: 50, drawSVG: 0, ease: "power4"});
		tlAnimateSvgInnovation.from("#bulb-bottom", {duration:1,autoAlpha: 0, y:50, ease: "power4"}, "-=0.8");
		tlAnimateSvgInnovation.from("#wire", {duration:.9,drawSVG: 0}, "-=0.6");
		tlAnimateSvgInnovation.to("#wire", {duration:.1, opacity: 0}, "+=0.2");
		tlAnimateSvgInnovation.to("#wire", {duration:.1, opacity: 1});
		tlAnimateSvgInnovation.to("#wire", {duration:0, opacity: 0});
		tlAnimateSvgInnovation.to("#wire", {duration:.1, opacity: 1});
		tlAnimateSvgInnovation.to("#wire", {duration:0, opacity: 0});
		tlAnimateSvgInnovation.to("#wire", {duration:.1, opacity: 1});
		tlAnimateSvgInnovation.from("#bulb-top", {duration:.6,autoAlpha: 0, ease: "power4"}, "+=0.05");


		var tlAnimateSvgEmpathy = gsap.timeline({
			scrollTrigger: {
				trigger: "#svg-empathy",
				start: "top bottom",
				markers: false
			},
			delay:0
		});

		tlAnimateSvgEmpathy.from("#character-left", {duration:.9, x: -100, autoAlpha: 0, ease: "power4"});
		tlAnimateSvgEmpathy.from("#character-right", {duration:.9, x: 100, autoAlpha: 0, ease: "power4"}, "-=0.7");
		tlAnimateSvgEmpathy.from("#thoughts", {duration:6, drawSVG: 0, ease: "power2"}, "-=.6");





	}





});


