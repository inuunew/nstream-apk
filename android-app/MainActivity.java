package com.inuutyzdev.nstream;

import android.os.Bundle;
import android.util.Log;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;
import com.getcapacitor.BridgeActivity;
import java.lang.reflect.Method;
import java.util.HashSet;
import java.util.Set;

/**
 * Capacitor 6 hanya memasang jembatan plugin (Filesystem, App, dll.) di alamat situs (server.url).
 * Halaman lokal https://localhost/offline.html (pemutar offline) jadi tidak punya plugin sama sekali.
 * Patch ini menambahkan https://localhost ke daftar asal yang mendapat jembatan tersebut.
 */
public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        patchJSInjection();
    }

    private void patchJSInjection() {
        try {
            if (!WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)) return;
            Method getInjector = bridge.getClass().getDeclaredMethod("getJSInjector");
            getInjector.setAccessible(true);
            Object injector = getInjector.invoke(bridge);
            Method getScript = injector.getClass().getDeclaredMethod("getScriptString");
            getScript.setAccessible(true);
            String script = (String) getScript.invoke(injector);
            Set<String> origins = new HashSet<>();
            origins.add("https://localhost");
            WebViewCompat.addDocumentStartJavaScript(bridge.getWebView(), script, origins);
        } catch (Exception e) {
            Log.e("NSTREAM", "patchJSInjection gagal: " + e);
        }
    }
}
