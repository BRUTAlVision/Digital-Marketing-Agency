@php
    $services = [
        ['01', 'Website Development', 'Fast, secure, custom-built websites and web apps engineered around your business goals.'],
        ['02', 'Web Design Revamp', 'Tired site? We modernise the look, the UX and the performance without losing your brand.'],
        ['03', 'Event Management', 'End-to-end planning and delivery for launches, conferences and brand experiences.'],
        ['04', 'Content Writing', 'Clear, persuasive copy for websites, blogs and campaigns that sounds like you.'],
    ];
@endphp
<section class="section" id="services">
    <div class="container">
        <header class="section__head reveal">
            <span class="eyebrow">What We Do</span>
            <h2>Four services. One focused team.</h2>
            <p>Everything you need to build, refresh and promote your brand online and offline.</p>
        </header>
        <div class="grid grid--4">
            @foreach ($services as [$num, $title, $text])
                <article class="card reveal" style="--d: {{ $loop->index * .08 }}s">
                    <span class="card__num">{{ $num }}</span>
                    <h3>{{ $title }}</h3>
                    <p>{{ $text }}</p>
                </article>
            @endforeach
        </div>
    </div>
</section>
