@php
    $points = [
        ['3+ Years in Digital Marketing', 'Hands-on experience across the digital landscape.', '--purple'],
        ['4 Core Services', 'A tight offering we do well, rather than everything badly.', '--cyan'],
        ['UAE Based & Operating', 'Rooted in the region, available to clients worldwide.', '--coral'],
        ['Fresh Energy, Serious Work', 'New to the market, not to the craft.', '--amber'],
    ];
@endphp
<section class="section section--light" id="why-us">
    <div class="container why">
        <header class="section__head reveal">
            <span class="eyebrow">Why Cravio</span>
            <h2>Honest about <span class="grad">who we are.</span></h2>
            <p>No inflated numbers, no empty promises — just focused people doing careful work for you.</p>
        </header>
        <div class="grid grid--2">
            @foreach ($points as [$title, $text, $color])
                <div class="point reveal" style="--d: {{ $loop->index * .08 }}s; --c: var({{ $color }})">
                    <span class="point__bar" aria-hidden="true"></span>
                    <h3>{{ $title }}</h3>
                    <p>{{ $text }}</p>
                </div>
            @endforeach
        </div>
    </div>
</section>
