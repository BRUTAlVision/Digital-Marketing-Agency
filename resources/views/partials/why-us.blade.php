<section class="section section--cream" id="expect">
    <div class="container">
        <header class="section__head reveal">
            <span class="eyebrow">Why Cravio</span>
            <h2>What you can <span class="grad">expect from us.</span></h2>
        </header>
        <div class="expect">
            @foreach (config('site.values') as [$title, $text])
                <div class="expect__item reveal" style="--d: {{ $loop->index * .1 }}s">
                    <span class="expect__n">{{ $loop->iteration }}</span>
                    <h3>{{ $title }}</h3>
                    <p>{{ $text }}</p>
                </div>
            @endforeach
        </div>
        <div class="section__more reveal">
            <a href="{{ route('why-us') }}" class="btn btn--dark">More about us <span class="arrow">→</span></a>
        </div>
    </div>
</section>
