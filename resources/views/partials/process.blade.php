@php
    $steps = [
        ['Discovery', 'We listen first — your goals, audience and constraints.'],
        ['Strategy', 'A clear plan, scope and timeline before any work begins.'],
        ['Build', 'Design and development in the open, with regular check-ins.'],
        ['Launch', 'We ship, test and hand over — and stay close afterwards.'],
    ];
@endphp
<section class="section" id="process">
    <div class="container">
        <header class="section__head reveal">
            <span class="eyebrow">How We Work</span>
            <h2>From first call to launch day.</h2>
        </header>
        <ol class="steps">
            @foreach ($steps as [$title, $text])
                <li class="step reveal" style="--d: {{ $loop->index * .1 }}s">
                    <span class="step__num">{{ $loop->iteration }}</span>
                    <h3>{{ $title }}</h3>
                    <p>{{ $text }}</p>
                </li>
            @endforeach
        </ol>
    </div>
</section>
