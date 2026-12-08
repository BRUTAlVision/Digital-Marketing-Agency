@php
    $points = [
        ['3+ Years in Digital Marketing', 'Hands-on experience across the digital landscape.'],
        ['4 Core Services', 'A tight offering we do well, rather than everything badly.'],
        ['UAE Based & Operating', 'Rooted in the region, available to clients worldwide.'],
        ['Fresh Energy, Serious Work', 'New to the market, not to the craft.'],
    ];
@endphp
<section class="section" id="why-us">
    <div class="container">
        <header class="section__head reveal">
            <span class="eyebrow">Why Cravio</span>
            <h2>Honest about who we are.</h2>
        </header>
        <div class="grid grid--2">
            @foreach ($points as [$title, $text])
                <div class="point reveal" style="--d: {{ $loop->index * .08 }}s">
                    <span class="point__dot" aria-hidden="true"></span>
                    <div>
                        <h3>{{ $title }}</h3>
                        <p>{{ $text }}</p>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>
