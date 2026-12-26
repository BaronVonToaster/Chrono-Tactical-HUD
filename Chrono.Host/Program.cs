using System.Diagnostics;
using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var appRoot = Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "..", "app"));
if (!Directory.Exists(appRoot))
{
    appRoot = Path.GetFullPath(Path.Combine(Directory.GetCurrentDirectory(), "app"));
}

var fileProvider = new PhysicalFileProvider(appRoot);
app.UseDefaultFiles(new DefaultFilesOptions { FileProvider = fileProvider });
app.UseStaticFiles(new StaticFileOptions { FileProvider = fileProvider });

var url = "http://localhost:5080";
app.Urls.Add(url);

app.Lifetime.ApplicationStarted.Register(() =>
{
    Console.WriteLine($"CHRONO Tactical Host running at {url}");
    Console.WriteLine($"Serving assets from: {appRoot}");
    if (args.Contains("--no-browser")) return;
    try
    {
        if (OperatingSystem.IsWindows())
        {
            Process.Start(new ProcessStartInfo("cmd", $"/c start msedge --app={url}") { CreateNoWindow = true });
        }
        else if (OperatingSystem.IsMacOS())
        {
            Process.Start("open", url);
        }
    }
    catch
    {
        // Ignore if browser auto-launch is unavailable
    }
});

app.Run();
