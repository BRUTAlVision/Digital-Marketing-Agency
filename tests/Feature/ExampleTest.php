<?php

namespace Tests\Feature;

use Tests\TestCase;

class ExampleTest extends TestCase
{
    public function test_home_page_renders(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee('We Cravio.')
            ->assertSee('Book Free Strategy Call')
            ->assertSee('Website Development');
    }
}
