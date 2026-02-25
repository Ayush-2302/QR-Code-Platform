import React from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";
import Alert from "../../ui/Alert";

const WifiForm = ({
  formik,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
  formError,
  setFormError,
  primaryColor,
  setPrimaryColor,
  logo,
  handleLogoUpload,
  removeLogo,
}) => {
  const [showColorPicker, setShowColorPicker] = React.useState(false);

  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <Icon icon="ph:wifi-high-bold" className="text-xl" />
        </div>
        <h2 className="text-2xl font-bold text-text">WiFi Details</h2>
      </div>

      {formError && (
        <Alert
          type="error"
          message={formError}
          onClose={() => setFormError(null)}
          className="mb-4"
        />
      )}

      <div className="space-y-4">
        <div>
          <label className="text-sm font-bold text-text-muted mb-2 flex items-center gap-2 uppercase tracking-wider">
            <Icon icon="ph:broadcast-bold" className="text-primary" />
            Network Name (SSID) *
          </label>
          <input
            className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-bold"
            placeholder="MyWiFi"
            {...formik.getFieldProps("ssid")}
          />
          {formik.touched.ssid && formik.errors.ssid && (
            <p className="text-danger text-[10px] mt-1 font-medium">
              {formik.errors.ssid}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-bold text-text-muted mb-2 flex items-center gap-2 uppercase tracking-wider">
            <Icon icon="ph:lock-key-bold" className="text-primary" />
            Password
          </label>
          <div className="relative group">
            <input
              type="text"
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-bold"
              placeholder="SecretPassword123"
              {...formik.getFieldProps("password")}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="text-sm font-bold text-text-muted mb-2 flex items-center gap-2 uppercase tracking-wider">
              <Icon icon="ph:shield-check-bold" className="text-primary" />
              Encryption
            </label>
            <div className="relative">
              <select
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text appearance-none cursor-pointer font-bold"
                {...formik.getFieldProps("encryption")}
              >
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="nopass">No Password</option>
              </select>
              <Icon
                icon="ph:caret-down-bold"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none text-xs"
              />
            </div>
          </div>
          <div className="flex items-end pb-1">
            <label className="flex items-center gap-3 cursor-pointer group p-2 rounded-xl hover:bg-muted/30 transition border border-transparent hover:border-muted">
              <input
                type="checkbox"
                className="w-5 h-5 rounded-md border-border-strong bg-muted/50 text-primary focus:ring-primary accent-primary transition"
                {...formik.getFieldProps("hidden")}
                checked={formik.values.hidden}
              />
              <span className="text-sm font-bold text-text group-hover:text-primary transition uppercase tracking-tighter">
                Hidden Network
              </span>
            </label>
          </div>
        </div>
      </div>

      <div className="border-t border-muted pt-6 space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Icon icon="ph:palette-bold" className="text-xl" />
          </div>
          <h2 className="text-2xl font-bold text-text">Branding & Logo</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Color Picker */}
          <div>
            <label className="text-sm font-bold text-text-muted mb-3 flex items-center gap-2 uppercase tracking-wider">
              Theme Color
            </label>
            <div className="flex items-center gap-3 bg-muted/20 p-4 rounded-xl border border-muted">
              <div
                className="w-12 h-12 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ background: primaryColor }}
                onClick={() => setShowColorPicker(!showColorPicker)}
              />
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-text-muted uppercase">
                  {primaryColor}
                </span>
                <button
                  type="button"
                  onClick={() => setShowColorPicker(!showColorPicker)}
                  className="text-xs font-bold text-primary hover:underline"
                >
                  {showColorPicker ? "Close Picker" : "Select Color"}
                </button>
              </div>
            </div>
            {showColorPicker && (
              <div className="mt-2 absolute z-20">
                <div
                  className="fixed inset-0"
                  onClick={() => setShowColorPicker(false)}
                />
                <div className="relative">
                  <SketchPicker
                    color={primaryColor}
                    onChange={(c) => setPrimaryColor(c.hex)}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Logo Upload */}
          <div>
            <label className="text-sm font-bold text-text-muted mb-3 flex items-center gap-2 uppercase tracking-wider">
              Upload Logo
            </label>
            {!logo ? (
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-muted rounded-xl bg-muted/20 hover:bg-muted/30 transition cursor-pointer group">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Icon
                    icon="ph:cloud-arrow-up-bold"
                    className="text-3xl text-text-muted group-hover:text-primary transition"
                  />
                  <p className="text-xs font-bold text-text-muted mt-2 uppercase tracking-tighter">
                    Logo JPG/PNG
                  </p>
                </div>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleLogoUpload}
                />
              </label>
            ) : (
              <div className="relative w-full h-32 rounded-xl overflow-hidden border border-muted group shadow-inner bg-muted/10">
                <img
                  src={logo}
                  alt="Logo"
                  className="w-full h-full object-contain p-2"
                />
                <button
                  onClick={removeLogo}
                  className="absolute top-2 right-2 w-8 h-8 rounded-full bg-danger text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all opacity-0 group-hover:opacity-100"
                >
                  <Icon icon="ph:x-bold" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="pt-2">
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={handleSaveAndGenerate}
          disabled={isSaving}
          loading={isSaving}
          className="py-4 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Icon
            icon={generatedLink ? "ph:check-circle-bold" : "ph:qr-code-bold"}
            className="mr-2 text-xl"
          />
          {isSaving
            ? "Saving WiFi QR..."
            : generatedLink
              ? "Changes Saved!"
              : "Save & Generate Link"}
        </Button>
      </div>

      {generatedLink && (
        <div className="p-4 rounded-2xl bg-secondary/10 border border-secondary/20 animate-in zoom-in-95 duration-300">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
              <Icon icon="ph:link-bold" />
            </div>
            <div>
              <p className="text-xs font-bold text-text-muted uppercase">
                Shareable Link
              </p>
              <a
                href={generatedLink}
                target="_blank"
                className="text-sm font-bold text-primary hover:underline break-all"
              >
                {generatedLink}
              </a>
            </div>
          </div>
          <p className="text-[10px] text-text-muted italic">
            Scan the QR code to connect to {formik.values.ssid}.
          </p>
        </div>
      )}
    </div>
  );
};

export default WifiForm;
