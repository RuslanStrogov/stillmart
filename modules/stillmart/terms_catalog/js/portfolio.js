(function ($, Drupal) {
    Drupal.behaviors.portfolio = {
        attach: function (context, settings) {


            $('.portfolio-wrapper', context).each(function () {
                var portfolio_wrapper = $(this);
                var $filter = portfolio_wrapper.find('.portfolio-filter');
                var $holder = portfolio_wrapper.find('.portfolio-items');


                if ($holder.hasClass('masonry-layout')) {
                    $holder.masonry({
                        itemSelector: '.portfolio-item-visible'
                    });
                }


                $filter.find('a').on('click', function (e) {

                    $holder.css('opacity', 0);
                    var $this = $(this);
                    var $filterType = $this.attr('data-id');
                    $filter.find('li').removeClass('active');
                    $this.parent('li').addClass('active');
                    $holder.find('li').each(function () {
                        var $item = $(this);
                        if ($filterType !== '*' && $item.attr('data-id') !== $filterType) {
                            $item.addClass('hidden').removeClass('portfolio-item-visible');
                        } else {
                            $item.removeClass('hidden').addClass('portfolio-item-visible');
                        }
                    });

                    $(document).trigger('portfolioFilterClick', [$holder]);

                    $holder.css('opacity', 1);


                    e.preventDefault();
                });


            });


            $(document).on('portfolioFilterClick', function (e, holder) {
                if (holder.hasClass('masonry-layout')) {
                    holder.masonry('reloadItems');
                    holder.masonry({itemSelector: '.portfolio-item-visible'});

                }
            });

            // make this work with ajax views load more infiniteScroll plugin

            $(document).on('infiniteScrollComplete', function (e, new_view, exist_view) {

                var old_wrapper = new_view.find('.portfolio-wrapper:first');
                var new_wrapper = new_view.find('.portfolio-wrapper:not(:first-child)');
                var new_items = new_wrapper.find('.portfolio-items');
                if (new_items.length) {
                    new_items = new_items.html();
                    old_wrapper.find('.portfolio-items').append(new_items);

                    if (old_wrapper.hasClass('masonry-layout')) {
                        old_wrapper.masonry('appended', new_items);
                    }

                }
                new_wrapper.remove();

                var new_holder = old_wrapper.find('.portfolio-items');

                // check if filter is active show only items belong to the filter and hide other ones.
                var active_filter_item = old_wrapper.find('.portfolio-filter li.active a').attr('data-id');
                new_holder.find('li').each(function () {
                    var $item = $(this);
                    if (active_filter_item !== '*' && $item.attr('data-id') !== active_filter_item) {
                        $item.addClass('hidden').removeClass('portfolio-item-visible');
                    } else {
                        $item.removeClass('hidden').addClass('portfolio-item-visible');
                    }
                });


                $(document).trigger('portfolioItemsAjaxLoaded', [new_holder]);


            });


        }
    };


    $.fn.extend({
        animateCss: function (animationName) {
            var animationEnd = 'webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend';
            $(this).addClass('animated ' + animationName).one(animationEnd, function () {
                $(this).removeClass('animated ' + animationName);
            });
        }
    });


})(jQuery, Drupal);