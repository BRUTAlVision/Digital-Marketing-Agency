<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Filesystem\Filesystem;

class ExportStaticSite extends Command
{
    protected $signature = 'site:export {--path=dist : Output directory}';

    protected $description = 'Render the home page to static HTML (for Netlify and other static hosts)';

    public function handle(Filesystem $files): int
    {
        if (! $files->exists(public_path('build/manifest.json'))) {
            $this->error('Run "npm run build" first.');

            return self::FAILURE;
        }

        $out = base_path($this->option('path'));
        $files->deleteDirectory($out);
        $files->makeDirectory($out, 0755, true);

        // Render with a placeholder host, then make every URL root-relative.
        config(['app.url' => 'http://static.invalid']);
        url()->forceRootUrl('http://static.invalid');

        $html = view('pages.home')->render();
        $html = str_replace(['http://static.invalid/', 'http://static.invalid'], ['/', '/'], $html);

        $files->put("$out/index.html", $html);
        $files->copyDirectory(public_path('build'), "$out/build");

        foreach (['favicon.ico', 'robots.txt'] as $asset) {
            if ($files->exists(public_path($asset))) {
                $files->copy(public_path($asset), "$out/$asset");
            }
        }

        $this->info("Static site written to {$this->option('path')}/");

        return self::SUCCESS;
    }
}
