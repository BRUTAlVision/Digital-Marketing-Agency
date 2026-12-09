<section class="section section--amber" id="why-us">
    <div class="container why">
        <header class="section__head reveal">
            <span class="eyebrow">Why Cravio</span>
            <h2>Honest about <span class="grad">who we are.</span></h2>
            <p>No inflated numbers, no empty promises — just focused people doing careful work for you.</p>
            <a href="{{ route('why-us') }}" class="btn btn--dark">Why work with us <span class="arrow">→</span></a>
        </header>
        <div class="grid grid--2">
            @foreach (config('site.points') as $p)
                <div class="point reveal" style="--d: {{ $loop->index * .08 }}s; --c: var({{ $p['color'] }})">
                    <span class="point__bar" aria-hidden="true"></span>
                    <h3>{{ $p['title'] }}</h3>
                    <p>{{ $p['short'] }}</p>
                </div>
            @endforeach
        </div>
    </div>
</section>
