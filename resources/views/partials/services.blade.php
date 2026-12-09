<section class="section section--white" id="services">
    <div class="container">
        <header class="section__head reveal">
            <span class="eyebrow">What We Do</span>
            <h2>Four services. <span class="grad">One focused team.</span></h2>
            <p>Everything you need to build, refresh and promote your brand online and offline.</p>
        </header>
        <div class="grid bento">
            @foreach (config('site.services') as $s)
                <article @class(['card', 'spot', 'reveal', 'card--wide' => in_array($loop->index, [0, 3])]) style="--d: {{ $loop->index * .08 }}s; --c: var({{ $s['color'] }}); --fill: {{ $s['fill'] }}">
                    <span class="card__num">{{ $s['num'] }}</span>
                    <div class="card__icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{!! $s['icon'] !!}</svg>
                    </div>
                    <h3>{{ $s['title'] }}</h3>
                    <p>{{ $s['short'] }}</p>
                    <a href="{{ route('services') }}#{{ $s['slug'] }}" class="card__link">Learn more <span>→</span></a>
                </article>
            @endforeach
        </div>
        <div class="section__more reveal">
            <a href="{{ route('services') }}" class="btn btn--ghost">See all services in detail <span class="arrow">→</span></a>
        </div>
    </div>
</section>
