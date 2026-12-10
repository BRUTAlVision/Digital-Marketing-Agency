<section class="hero" id="home">
    <div class="blob blob--1" aria-hidden="true"></div>
    <div class="blob blob--2" aria-hidden="true"></div>
    <div class="blob blob--3" aria-hidden="true"></div>
    <div class="hero__grid" aria-hidden="true"></div>

    <div class="container hero__layout">
        <div class="hero__copy">
            <span class="badge fade-up"><b class="live"></b><span aria-hidden="true">✦</span> Based in UAE · Working Worldwide</span>
            <h1>
                <span class="line"><span style="--d:.1s">We Create.</span></span>
                <span class="line"><span style="--d:.25s"><span class="grad">We Cravio.</span></span></span>
            </h1>
            <p class="hero__rotator fade-up" style="--d:.35s">
                We craft <span class="rotator" id="rotator" data-words='["websites","redesigns","events","content"]'>websites</span> that stand out.
            </p>
            <p class="hero__sub fade-up" style="--d:.4s">
                A UAE-based digital agency building websites, redesigns, events and content
                for brands that want to be seen — anywhere in the world.
            </p>
            <div class="hero__actions fade-up" style="--d:.5s">
                <a href="{{ route('services') }}" class="btn btn--primary magnetic">Explore Services</a>
                <a href="{{ route('contact') }}" class="btn btn--ghost magnetic">Start a Project <span class="arrow">→</span></a>
            </div>
            <ul class="hero__trust fade-up" style="--d:.6s">
                <li>UAE based</li>
                <li>Clients worldwide</li>
                <li>Free strategy call</li>
            </ul>
        </div>

        <div class="hero__visual" aria-hidden="true">
            <div class="collage">
                @foreach (config('site.services') as $s)
                    <div class="collage__tile" style="--i: {{ $loop->index }}">
                        <span class="collage__num">{{ $s['num'] }}</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">{!! $s['icon'] !!}</svg>
                        <b>{{ $s['title'] }}</b>
                    </div>
                @endforeach
                <div class="collage__badge">
                    <svg viewBox="0 0 120 120"><defs><path id="ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><text><textPath href="#ring">CREATE • DESIGN • BUILD • LAUNCH • </textPath></text></svg>
                    <span>↗</span>
                </div>
            </div>
        </div>
    </div>
    <a href="#services" class="scroll-hint" aria-label="Scroll to services"><span></span></a>
</section>
