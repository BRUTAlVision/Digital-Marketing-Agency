<form class="cta__form" id="contactForm" data-email="{{ config('site.email') }}" novalidate>
    <fieldset>
        <legend>I'm interested in <span class="muted">(choose any)</span></legend>
        <div class="chips">
            @foreach (config('site.services') as $s)
                <label class="chip"><input type="checkbox" name="topic" value="{{ $s['title'] }}"><span>{{ $s['title'] }}</span></label>
            @endforeach
        </div>
    </fieldset>
    <div class="field">
        <label for="cName">Your name</label>
        <input type="text" id="cName" placeholder="e.g. Ahmed Khan" autocomplete="name" required aria-describedby="cNameErr">
        <p class="field__error" id="cNameErr" role="alert"></p>
    </div>
    <div class="field">
        <label for="cMsg">About your project <span class="muted">(optional)</span></label>
        <textarea id="cMsg" rows="4" placeholder="What do you want to build, fix or launch?"></textarea>
    </div>
    <button type="submit" class="btn btn--primary btn--lg magnetic" id="cBtn">Book Free Strategy Call →</button>
    <small id="cStatus" role="status" aria-live="polite">Opens your email app with the details filled in.</small>
</form>
