@extends('layouts.app')
@section('title', 'Services — Cravio')
@section('description', 'Website development, web design revamps, event management and content writing from Cravio, a UAE-based digital agency.')

@section('content')
    @include('partials.page-hero', [
        'eyebrow' => 'Our Services',
        'title' => 'What we do, <span class="grad">in detail.</span>',
        'text' => 'Four focused services — each explained below so you know exactly what you get.',
    ])

    <nav class="jump" aria-label="Jump to a service">
        <div class="container jump__inner">
            @foreach (config('site.services') as $s)
                <a href="#{{ $s['slug'] }}" data-jump style="--c: var({{ $s['color'] }}); --fill: {{ $s['fill'] }}">{{ $s['title'] }}</a>
            @endforeach
        </div>
    </nav>

    <section class="section section--white svc-list">
        <div class="container">
            @foreach (config('site.services') as $s)
                <article class="svc reveal @if ($loop->even) svc--rev @endif" id="{{ $s['slug'] }}" style="--c: var({{ $s['color'] }}); --fill: {{ $s['fill'] }}">
                    <div class="svc__visual spot">
                        <span class="svc__num">{{ $s['num'] }}</span>
                        <div class="svc__icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{!! $s['icon'] !!}</svg>
                        </div>
                        <div class="svc__for">
                            <small>Great for</small>
                            @foreach ($s['for'] as $f)<span>{{ $f }}</span>@endforeach
                        </div>
                    </div>
                    <div class="svc__body">
                        <h2>{{ $s['title'] }}</h2>
                        <p class="svc__lead">{{ $s['long'] }}</p>
                        <h3>What's included</h3>
                        <ul class="ticks">
                            @foreach ($s['includes'] as $item)<li>{{ $item }}</li>@endforeach
                        </ul>
                        <a href="{{ route('contact') }}" class="btn btn--primary btn--sm magnetic">Ask about {{ $s['title'] }} →</a>
                    </div>
                </article>
            @endforeach
        </div>
    </section>

    @include('partials.marquee')
    @include('partials.process')
    @include('partials.contact')
@endsection
