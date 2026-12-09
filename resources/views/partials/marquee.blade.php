@php $items = ['Website Development', 'Web Design Revamp', 'Event Management', 'Content Writing']; @endphp
<div class="marquee-wrap" aria-hidden="true">
<div class="marquee">
    <div class="marquee__track">
        @for ($i = 0; $i < 2; $i++)
            <div class="marquee__group">
                @for ($j = 0; $j < 2; $j++)
                    @foreach ($items as $item)
                        <span>{{ $item }}</span><i>✦</i>
                    @endforeach
                @endfor
            </div>
        @endfor
    </div>
</div>
</div>
