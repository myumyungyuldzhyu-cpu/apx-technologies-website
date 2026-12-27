
$ErrorActionPreference = "Stop"

$path = (Resolve-Path "components\ProjectsGallery.tsx").Path
$page = [System.IO.File]::ReadAllText($path)

$updates = @(
    @{
        Image = "pergoli.webp"
        Url = "https://pergola.apxtechnologies.dev"
        Complete = $true
    },
    @{
        Image = "dentalux-premium.webp"
        Url = "https://dentalux.apxtechnologies.dev"
        Complete = $true
    },
    @{
        Image = "apx-shoes.webp"
        Url = "https://shoes.apxtechnologies.dev"
        Complete = $true
    },
    @{
        Image = "apx-clothing.webp"
        Url = "https://clothing.apxtechnologies.dev"
        Complete = $true
    },
    @{
        Image = "apx-parfume.webp"
        Url = "https://parfume.apxtechnologies.dev"
        Complete = $true
    },
    @{
        Image = "apx-mobile.webp"
        Url = "https://mobile.apxtechnologies.dev"
        Complete = $true
    },
    @{
        Image = "delchevi-mebeli.webp"
        Url = "https://www.delchevi-mebeli.com"
        Complete = $true
    },
    @{
        Image = "okolo-men.webp"
        Url = "https://www.okolomen.com"
        Complete = $true
    }
)

$includeMobile = Read-Host "Is APX Mobile published and publicly accessible? (Y/N)"
$includeCare = Read-Host "Is APX Care safe for public access? (Y/N)"

if ($includeMobile -ne "Y") {
    $updates = @($updates | Where-Object {
        $_.Image -ne "apx-mobile.webp"
    })
}

if ($includeCare -eq "Y") {
    $updates += @{
        Image = "apx-care.webp"
        Url = "https://care.apxtechnologies.dev"
        Complete = $true
    }
}

$completedStatus = -join (
    @(1047,1072,1074,1098,1088,1096,1077,1085,32,1087,1088,1086,1077,1082,1090) |
    ForEach-Object { [char]$_ }
)

foreach ($project in $updates) {

    $image = [regex]::Escape($project.Image)

    $pattern = '(?s)\{\s*name:\s*"[^"]+".*?image:\s*"/projects/' +
        $image + '"\s*,\s*url:\s*(?:null|"[^"]*")\s*,\s*\}'

    $blocks = [regex]::Matches(
        $page,
        '\{\s*name:\s*"[^"]+"[^{}]*\}'
    )

    $found = $false

    foreach ($match in $blocks) {

        if ($match.Value -notmatch $pattern) {
            continue
        }

        $old = $match.Value

        $new = [regex]::Replace(
            $old,
            'url:\s*(?:null|"[^"]*")',
            ('url: "' + $project.Url + '"')
        )

        if ($project.Complete) {
            $new = [regex]::Replace(
                $new,
                'status:\s*"[^"]*"',
                ('status: "' + $completedStatus + '"')
            )
        }

        $page = $page.Replace($old, $new)
        $found = $true

        Write-Host "UPDATED: $($project.Image)" -ForegroundColor Green
        break
    }

    if (-not $found) {
        throw "Project not found: $($project.Image)"
    }
}

$utf8 = New-Object System.Text.UTF8Encoding($false)

[System.IO.File]::WriteAllText(
    $path,
    $page,
    $utf8
)

Write-Host ""
Write-Host "===================================" -ForegroundColor Cyan
Write-Host " APX PORTFOLIO UPDATED SUCCESSFULLY" -ForegroundColor Green
Write-Host "===================================" -ForegroundColor Cyan
