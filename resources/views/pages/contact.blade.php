@extends('layouts.app')
@section('title', 'Contact — Cravio')
@section('description', 'Book a free strategy call with Cravio, a UAE-based digital agency working with clients worldwide.')

@section('content')
    @include('partials.page-hero', [
        'eyebrow' => "Let's Talk",
        'title' => 'Start a project, <span class="grad">or just say hi.</span>',
        'text' => 'Tell us what you need and we will get back to you. The first strategy call is free.',
    ])

    <section class="section section--light">
        <div class="container contact">
            <div class="contact__info">
                <div class="info spot" style="--c: var(--purple)">
                    <small>Email</small>
                    <a href="mailto:{{ config('site.email') }}">{{ config('site.email') }}</a>
                </div>
                <div class="info spot" style="--c: var(--cyan)">
                    <small>Location</small>
                    <p>United Arab Emirates<br>Working with clients worldwide</p>
                </div>
                <div class="info spot" style="--c: var(--coral)">
                    <small>What happens next</small>
                    <ol class="next">
                        <li>You send us a few details.</li>
                        <li>We reply to arrange a free strategy call.</li>
                        <li>After the call, you get a clear proposal.</li>
                    </ol>
                </div>
            </div>
            <div class="cta cta--form reveal">
                <h2>Book your <span class="grad">free strategy call</span></h2>
                @include('partials.contact-form')
            </div>
        </div>
    </section>

    <section class="section section--white">
        <div class="container faq">
            <header class="section__head reveal">
                <span class="eyebrow">FAQ</span>
                <h2>Common <span class="grad">questions.</span></h2>
            </header>
            <div class="faq__list">
                @foreach (config('site.faq') as [$q, $a])
                    <details class="reveal">
                        <summary>{{ $q }}</summary>
                        <p>{{ $a }}</p>
                    </details>
                @endforeach
            </div>
        </div>
    </section>
@endsection
