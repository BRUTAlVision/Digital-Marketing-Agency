@php
    $steps = [
        ['Discovery', 'We listen first — your goals, audience and constraints.'],
        ['Strategy', 'A clear plan, scope and timeline before any work begins.'],
        ['Build', 'Design and development in the open, with regular check-ins.'],
        ['Launch', 'We ship, test and hand over — and stay close afterwards.'],
    ];
@endphp
<section class="section section--ink" id="process">
    <div class="container">
        <header class="section__head section__head--center reveal">
            <span class="eyebrow">How We Work</span>
            <h2>From first call to <span class="grad">launch day.</span></h2>
        </header>
        <div class="process__layout">
        <div class="process__3d" data-process3d aria-hidden="true"></div>
        <ol class="steps" id="steps">
            <span class="steps__line" aria-hidden="true"><span id="stepsFill"></span></span>
            @foreach ($steps as [$title, $text])
                <li class="step spot reveal" style="--d: {{ $loop->index * .12 }}s">
                    <span class="step__num">{{ $loop->iteration }}</span>
                    <h3>{{ $title }}</h3>
                    <p>{{ $text }}</p>
                </li>
            @endforeach
        </ol>
        </div>
    </div>
</section>
