(function (jQuery, Drupal, drupalSettings) {

  console.log(jQuery);
  console.log(Drupal);
  console.log(drupalSettings);

  preloaderInit();
  initCalc();
  initUX();
  initNav();
  //initMasonry();
  //initLightbox();
  initMobileNav();
  //initParallax();
  //initBackstretch();
  //initBGVimeo();
  //initOwlCarousel();
  initElements();
  //initContactForm();


  // jQuery('a.ajax-link').on('click', function () {
  //   jQuery('#ajax-content').animate({
  //     opacity: 0
  //   }, 0, function () {
  //     // Animation complete.
  //     //Shows Preloader
  //     showPreloader();
  //   });
  //
  //   var link = jQuery(this).attr('href');
  //   $.ajax({
  //     type: 'POST',
  //     url: jQuery(this).attr('href'),
  //     processData: true,
  //     dataType: 'html',
  //     success: function (data) {
  //       //Ttile Change
  //       document.title = jQuery(data).filter('title').text();
  //
  //       //Hash change
  //       if (typeof history.pushState != 'undefined') history.pushState(data, 'Page', link);
  //       var content_to_display = "#ajax-content";
  //       var content_container = "#ajax-content";
  //       //here both are same
  //
  //
  //       var delay = 0;
  //       setTimeout(function () {
  //
  //         jQuery('#ajax-content').css('opacity', '0');
  //         jQuery('body').addClass('preloader-running');
  //         jQuery('#status, #preloader').show(1000);
  //
  //         setTimeout(function () {
  //           jQuery('body').waitForImages({
  //             finished: function () {
  //
  //               // loading ajax content
  //               jQuery(content_container).html(jQuery(data).find(content_to_display).html());
  //               openPage();
  //             },
  //             waitForAll: true
  //           });
  //
  //         }, 1100);
  //
  //       }, delay);
  //
  //
  //     }
  //   });
  //
  //   return false;
  // });


  function backLoading() {
    //this enables users go back to previous page
    jQuery(window).on("popstate", function () {
      jQuery('body').fadeOut('slow', function () {
        location.reload();
      });
      jQuery('body').fadeIn();
    });
  }

  function preloaderInit() {
    showPreloader();
    // makes sure the whole site is loaded
    jQuery(window).load(function () {
      // will first fade out the loading animation
      hidePreloader();
    });
  }

  function showPreloader() {
    jQuery('#ajax-content').css('opacity', '0');
    jQuery('.sub-nav-wrap').hide();
    jQuery('body').addClass('preloader-running');
  }

  function hidePreloader() {
    jQuery("#status").fadeOut();
    // will fade out the whole DIV that covers the website.
    jQuery("#preloader").delay(1000).fadeOut(1000);
    jQuery('body').removeClass('preloader-running');
    jQuery('body').addClass('preloader-done');
    jQuery("#ajax-content").delay(1000).css('opacity', '1');
  }

  function openPage() {
    setTimeout(function () {
      hidePreloader();
    }, 1000);
    //re-initializing all the scripts again
    initCalc();
    initUX();
    initNav();
    //initMasonry();
    //initLightbox();
    initMobileNav();
    //initParallax();
    //initBackstretch();
    //initBGVimeo();
    //initOwlCarousel();
    initElements();
    // initContactForm();
    backLoading(); //this function should be called only after first page load
  }

// openPage: ends


  function initCalc() {
    jQuery(document).ready(function () {
      //Detecting viewpot dimension
      var vH = jQuery(window).height();
      var vW = jQuery(window).width();
      //Adjusting Intro Components Spacing based on detected screen resolution
      jQuery('.fullwidth').css('width', vW);
      jQuery('.fullheight').css('height', vH);
      jQuery('.halfwidth').css('width', vW / 2);
      jQuery('.halfheight').css('height', vH / 2);
      jQuery('.works-container').css('min-height', vH);
    });
    // ready: ends
  }

// initCalc: ends


  function initUX() {
    jQuery(document).ready(function () {


      jQuery("html,body").animate({scrollTop: 0}, 1000);
      //Displaying UI elements according to the availability of ajax loaded components
      jQuery('.works-filter-trigger').fadeOut();
      if (jQuery("#works-filter-panel").length) {
        jQuery('.works-filter-trigger').fadeIn(); //shows filter button only if filters are present
      }
      jQuery('.fullscreen-toggle').fadeIn();
      if (jQuery(".works-masonry-container").length) {
        jQuery('.fullscreen-toggle').fadeOut(); //shows fullscreen button only if masonry portfolio is present
      }

      jQuery('.works-filter-panel').slideUp();
      jQuery('.works-filter-panel').removeClass('is-visible');


      //MISC ACTIONS
      jQuery('.fullscreen-toggle').on('click', function () {
        jQuery('.masthead').fadeOut();
        jQuery('.sticky-sidebar').fadeOut();
        jQuery('.mastwrap').removeClass('spaced-left');
        jQuery('.onscreen-trigger').fadeIn();
      });

      jQuery('.onscreen-trigger').on('click', function () {
        jQuery(this).fadeOut();
        jQuery('.mastwrap').addClass('spaced-left');
        jQuery('.masthead').fadeIn();
        jQuery('.sticky-sidebar').fadeIn();

      });

      //Featured Side Panel View
      jQuery('.cd-btn').on('click', function (event) {
        event.preventDefault();
        jQuery('.featured-mask-overlay').fadeIn();
        jQuery('html, body').addClass('no-scroll-xy');
        jQuery('.cd-panel').addClass('is-visible');
      });
      //close the lateral panel
      jQuery('.cd-panel').on('click', function (event) {
        if (jQuery(event.target).is('.cd-panel') || jQuery(event.target).is('.cd-panel-close')) {
          jQuery('.cd-panel').removeClass('is-visible');
          event.preventDefault();
        }
        jQuery('.featured-mask-overlay').fadeOut('slow');
        jQuery('html, body').removeClass('no-scroll-xy');
      });
      //close the lateral panel on featured-item link click
      jQuery('.featured-item-block a').on('click', function (event) {
        event.preventDefault();
        jQuery('.cd-panel').removeClass('is-visible');
        jQuery('.featured-mask-overlay').fadeOut('slow');
        jQuery('html, body').removeClass('no-scroll-xy');
      });


      //Share Panel View
      jQuery('.share-panel-trigger').on('click', function (event) {
        event.preventDefault();
        if (jQuery(this).hasClass('show')) {
          jQuery(".share-panel").animate({
            right: "0"
          }, 700, function () {
            // Animation complete.
          });
        } else {
          jQuery(".share-panel").animate({
            right: "-400"
          }, 700, function () {
            // Animation complete.
          });
        }
      });

      jQuery('.share-panel-close').on('click', function (event) {
        event.preventDefault();
        jQuery(".share-panel").animate({
          right: "-400"
        }, 2500, function () {
          // Animation complete.
        });
      });


      //Works Filter Panel View
      jQuery('.works-filter-trigger').on('click', function (event) {
        event.preventDefault();
        jQuery('.works-filter-panel').slideDown();
        jQuery('.works-filter-panel').addClass('is-visible');
      });
    });
    // ready: ends
  }

// initUX: ends


  function initNav() {
    jQuery(document).ready(function () {
      //Navigation Sub Menu Triggering on hover and/or click
      jQuery('.sub-nav-wrap').fadeOut();
      jQuery('.trigger-sub-nav a').bind("mouseenter click", function () {
        jQuery('.sub-nav-wrap').show();
        jQuery('.sub-nav').hide();
        jQuery('.trigger-sub-nav a').removeClass('current-main-nav');
        jQuery(this).addClass('current-main-nav');
        jQuery('.sub-nav-wrap').show();
        var subnavIndex = jQuery(this).attr('data-sub-nav-target');
        jQuery('.sub-nav-' + subnavIndex).show();
      });


      //hiding sub menu on mouse enters the main navigation without a sub-nav for it
      jQuery('.mastnav li').not(".trigger-sub-nav").find('a').on('mouseenter', function () {
        jQuery('.trigger-sub-nav a').removeClass('current-main-nav');
        jQuery('.sub-nav-wrap').fadeOut('slow');
      });

    });
    // ready: ends
  }

// initNav: ends


  function initMasonry() {
    jQuery(document).ready(function () {
      //ISOTOPE INIT
      var $container1 = jQuery('.works-container');
      $container1.isotope({
        // options
        itemSelector: '.works-item',
        layoutMode: 'masonry',
        transitionDuration: '0.8s'
      });
      //forcing a perfect masonry layout after initial load
      setTimeout(function () {
        $container1.isotope('layout');
      }, 100);
      $container1.isotope('bindResize');
      //Isotope ReLayout on Page Load event.
      jQuery(window).load(function () {
        $container1.isotope('layout');
      });
      //Isotope ReLayout on Window Resize event.
      jQuery(window).on('resize', function () {
        $container1.isotope('layout');
      });
      //Isotope ReLayout on device orientation changes
      window.addEventListener("orientationchange", function () {
        $container1.isotope('layout');
      }, false);

      jQuery('.works-filter li a').on('click', function (event) {
        event.preventDefault();
        jQuery('.works-filter li a').removeClass('active');
        jQuery(this).addClass('active');
        var selector = jQuery(this).attr('data-filter');
        jQuery('.works-container').isotope({
          filter: selector
        });
        setTimeout(function () {
          $container1.isotope('layout');
        }, 800);
      });

    });
    // ready: ends
  }

// initMasonry: ends


  function initLightbox() {
    jQuery(document).ready(function () {
      //VENOBOX
      jQuery('.venobox, .image-lightbox-link').venobox({
        numeratio: true
      });
    });
    // ready: ends
  }

// initLightbox: ends


  function initMobileNav() {
    jQuery(document).ready(function () {
      //Mobile Only Navigation (multi level)
      jQuery('ul.slimmenu').slimmenu({
        resizeWidth: '1200',
        collapserTitle: '',
        easingEffect: 'easeInOutQuint',
        animSpeed: 'medium',
      });

      jQuery('.slimmenu li a:not(.sub-collapser)').on('click', function () {
        jQuery('ul.slimmenu').removeClass('expanded').slideUp();
      });
    });
    // ready: ends
  }

// initMobileNav: ends


  function initParallax() {
    jQuery(document).ready(function () {
      //PARALLAX
      function parallaxInit() {
        jQuery('.parallax, .parallax-layer').each(function () {
          jQuery(this).parallax("30%", 0.1);
        });
      }

      if (!device.tablet() && !device.mobile()) {

        //Activating Parallax effect if non-mobile device is detected
        jQuery(window).bind('load', function () {
          parallaxInit();
        });


      } else {

        //Dectivate Parallax effect if mobile device is detected (bg image is displayed)
        jQuery('.parallax, .parallax-layer').addClass('no-parallax');

      }

    });
    // ready: ends
  }

// initParallax: ends


  function initBackstretch() {
    if (jQuery(".slideshow-slide").length) {
      // backstretch slideshow extended by Designova
      var items = [];
      var captions = [];
      var numberOfSlides = jQuery('.slideshow-slide').length;
      jQuery('.slideshow-content').hide();
      jQuery('.slideshow-slide').each(function () {
        items.push(this.src);
        captions.push(this.title);
      });
      var options = {
        fade: "slow",
        duration: 4000
      };
      var currentIndex;
      // Start Backstretch, and save a reference to it.
      var slideshow = jQuery(".backstretch-wrap").backstretch(items, options);
      jQuery(window).on("backstretch.show", function (e, instance) {
        var newCaption = captions[instance.index];
        jQuery(".slideshow-caption").text(newCaption);
        currentIndex = slideshow.data('backstretch').current();
        jQuery('.count-current').html(currentIndex + 1);
        jQuery('.count-total').html(numberOfSlides);
      });
      jQuery(".slide-pause").on('click', function (e) {
        e.preventDefault();
        slideshow.data('backstretch').pause();
      });
      jQuery(".slide-prev").on('click', function (e) {
        e.preventDefault();
        slideshow.data('backstretch').prev();
      });
      jQuery(".slide-next").on('click', function (e) {
        e.preventDefault();
        slideshow.data('backstretch').next();
      });
      jQuery('.fullscreen-toggle').on('click', function (e) {
        e.preventDefault();
        jQuery('.slideshow-status').fadeIn();
        jQuery('.backstretch').css('opacity', 0);
        var vWnow = jQuery(window).width();
        slideshow.backstretch("resize");
        jQuery('.backstretch, .backstretch img').css('width', vWnow);
        jQuery('.backstretch img').css('left', 0);
        setTimeout(function () {
          slideshow.data('backstretch').show(currentIndex);
        }, 2700);
        setTimeout(function () {
          jQuery('.slideshow-status').fadeOut();
          jQuery('.backstretch').css('opacity', 1);
        }, 3000);
      });
      jQuery('.onscreen-trigger').on('click', function (e) {
        e.preventDefault();
        jQuery('.slideshow-status').fadeIn();
        jQuery('.backstretch').css('opacity', 0);
        setTimeout(function () {
          slideshow.data('backstretch').show(currentIndex);
        }, 2700);
        setTimeout(function () {
          jQuery('.slideshow-status').fadeOut();
          jQuery('.backstretch').css('opacity', 1);
        }, 3000);
        var vWafter = jQuery(window).width();
        var Wc1 = jQuery('header.masthead').width();
        var Wc2 = jQuery('.sticky-sidebar').width();
        slideshow.backstretch("resize");
        jQuery('.backstretch').css('width', vWafter - Wc1 - Wc2);
      });

    }
  }

// initBackstretch: ends


  function initBGVimeo() {
    jQuery(document).ready(function () {
      jQuery('#okplayer, #okplayer-mask').remove();
      if (jQuery("#bg-video-flag").length) {
        jQuery('body').add('#okplayer');
        jQuery('body').add('#okplayer-mask');
        //shows BG video only if .intro03 div is present
        if (!device.tablet() && !device.mobile()) {
          /* plays the BG Vimeo or Youtube video if non-mobile device is detected*/
          jQuery("body").okvideo({
            source: '112539263', //set your video source here
            autoplay: true,
            loop: true,
            highdef: true,
            hd: true,
            adproof: true,
            volume: 50 // control the video volume by setting a value from 0 to 99
          });

        } else {

          /* displays a poster image if mobile device is detected*/
          jQuery('body, .mastwrap').addClass('poster-img');

        }
        // inner if loop ends
      }
      // outer if loop ends

    });
    // ready: ends
  }

// initBGVimeo: ends


  function initOwlCarousel() {
    jQuery(document).ready(function () {
      if (jQuery(".agency-carousel-wrap").length) {
        jQuery(".agency-carousel").owlCarousel({
          loop: true,
          margin: 0,
          dots: false,
          nav: true,
          navText: false,
          responsive: {
            0: {
              items: 1
            },
            600: {
              items: 1
            },
            1000: {
              items: 2
            }
          }
        });
      }

      if (jQuery(".phrase-carousel").length) {
        jQuery(".phrase-carousel").owlCarousel({
          loop: true,
          margin: 0,
          dots: true,
          nav: false,
          navText: false,
          responsive: {
            0: {
              items: 1
            },
            600: {
              items: 3
            },
            1000: {
              items: 4
            }
          }
        });
      }

      if (jQuery(".team-carousel").length) {
        jQuery(".team-carousel").owlCarousel({
          loop: true,
          margin: 0,
          dots: false,
          nav: true,
          navText: false,
          responsive: {
            0: {
              items: 1
            },
            600: {
              items: 2
            },
            1000: {
              items: 3
            }
          }
        });
      }


      if (jQuery(".project-carousel-wrap").length) {
        jQuery(".project-carousel").owlCarousel({
          loop: true,
          margin: 0,
          dots: false,
          nav: true,
          navText: false,
          responsive: {
            0: {
              items: 1
            },
            600: {
              items: 1
            },
            1000: {
              items: 1
            }
          }
        });
      }
    });
    // ready: ends
  }

// initOwlCarousel: ends


  function initElements() {
    jQuery(document).ready(function () {

      jQuery(".dropdown").on("hover", function (e) {
        if (e.type == "mouseenter") {
          jQuery('.dropdown-menu', this).stop(true, true).slideDown("fast");
          jQuery(this).toggleClass('open');
        }
        else { // mouseleave
          jQuery('.dropdown-menu', this).stop(true, true).slideDown("fast");
          jQuery(this).toggleClass('open');
        }
      });

      // jQuery('#myCarousel').carousel({
      //   interval: 40000
      // });

      jQuery('.carousel .item').each(function () {
        var next = jQuery(this).next();
        if (!next.length) {
          next = jQuery(this).siblings(':first');
        }
        next.children(':first-child').clone().appendTo(jQuery(this));

        if (next.next().length > 0) {

          next.next().children(':first-child').clone().appendTo(jQuery(this)).addClass('rightest');

        }
        else {
          jQuery(this).siblings(':first').children(':first-child').clone().appendTo(jQuery(this));

        }
      });


      jQuery('.skills').waypoint(function () {
        jQuery('.progress-bar').each(function () {
          var progressValue = jQuery(this).attr('data-skills-value');
          jQuery(this).animate({
            width: progressValue + "%"
          }, 2500);
        });

      }, {offset: '35%'});


      //counter init
      jQuery('.elements-counter-wrap').waypoint(function () {

        jQuery(this).css('opacity', 1);
        jQuery('.elements-counter').each(function () {
          var $endNum = parseInt(jQuery(this).find('.number').text());
          jQuery(this).find('.number').countTo({
            from: 0,
            to: $endNum,
            speed: 2500,
            refreshInterval: 40
          });
        });

      }, {offset: '35%'});


    });
    // ready: ends
  }

// initElements: ends


  // function initContactForm() {
  //   jQuery(document).ready(function () {
  //     //CONTACT FORM VALIDATION
  //
  //     // hide messages
  //     jQuery(".error").hide();
  //     jQuery(".success").hide();
  //
  //     jQuery('#contactForm input').on('click', function () {
  //       jQuery(".error").fadeOut();
  //     });
  //
  //     // on submit...
  //     jQuery("#contactForm #submit").on('click', function () {
  //       jQuery(".error").hide();
  //
  //       //required:
  //
  //       //name
  //       var name = jQuery("input#name").val();
  //       if (name === "") {
  //         //jQuery("#error").fadeIn().text("Name required.");
  //         jQuery('#fname').fadeIn('slow');
  //         jQuery("input#name").focus();
  //         return false;
  //       }
  //
  //       //email (check if entered anything)
  //       var email = jQuery("input#email").val();
  //       //email (check if entered anything)
  //       if (email === "") {
  //         //jQuery("#error").fadeIn().text("Email required");
  //         jQuery('#fmail').fadeIn('slow');
  //         jQuery("input#email").focus();
  //         return false;
  //       }
  //
  //       //email (check if email entered is valid)
  //
  //       if (email !== "") { // If something was entered
  //         if (!isValidEmailAddress(email)) {
  //           jQuery('#fmail').fadeIn('slow'); //error message
  //           jQuery("input#email").focus(); //focus on email field
  //           return false;
  //         }
  //       }
  //
  //       function isValidEmailAddress(emailAddress) {
  //         var pattern = new RegExp(/^(("[\w-+\s]+")|([\w-+]+(?:\.[\w-+]+)*)|("[\w-+\s]+")([\w-+]+(?:\.[\w-+]+)*))(@((?:[\w-+]+\.)*\w[\w-+]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][\d]\.|1[\d]{2}\.|[\d]{1,2}\.))((25[0-5]|2[0-4][\d]|1[\d]{2}|[\d]{1,2})\.){2}(25[0-5]|2[0-4][\d]|1[\d]{2}|[\d]{1,2})\]?$)/i);
  //         return pattern.test(emailAddress);
  //       }
  //
  //
  //       // comments
  //       var comments = jQuery("#msg").val();
  //
  //       if (comments === "") {
  //         //jQuery("#error").fadeIn().text("Email required");
  //         jQuery('#fmsg').fadeIn('slow');
  //         jQuery("input#msg").focus();
  //         return false;
  //       }
  //     });
  //
  //
  //     return false;
  //   });
  //   // ready: ends
  // }

// initContactForm: ends

})(jQuery, Drupal, drupalSettings);


