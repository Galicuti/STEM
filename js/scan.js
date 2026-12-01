/* Nhận diện thật chỉ khi nạp thành công mô hình Teachable Machine. */
(() => {
    const E = ECO, { $, data, esc, item } = E;
    let model = null, image = null, stream = null, objectURL = null, last = null, imageVersion = 0;
    const profiles = window.ECO_SCAN_PROFILES;
    let queue = Promise.resolve(), loadingModel = false, predicting = false;
    const refresh = () => {
        const x = item($('scan-item').value);
        const d = E.decision(x, $('scan-condition').value, $('scan-accept').value);
        $('scan-result').className = 'result ' + d.tone;
        $('scan-result').innerHTML = profiles.render({x, decision:d, last, image, polymer:$('scan-polymer').value, confirmed:$('scan-confirm').checked});
        $('scan-save').disabled = !$('scan-confirm').checked;
    };
    const resetDetails = () => {
        $('scan-polymer').value = 'unknown';
        $('scan-condition').value = 'unknown';
        $('scan-accept').value = 'unknown';
    };
    const clearPrediction = () => {
        last = null;
        $('prediction-list').innerHTML = '';
        $('scan-confirm').checked = false;
        refresh();
    };
    const setImage = async (url) => {
        const version = ++imageVersion;
        image = null;
        $('predict').disabled = true;
        $('scan-item').value = 'unknown';
        resetDetails();
        clearPrediction();
        const im = new Image();
        im.alt = 'Ảnh vật dụng đang khảo sát';
        im.src = url;
        try {
            await im.decode();
            if (version !== imageVersion)
                return;
            image = im;
            $('scan-preview').replaceChildren(im);
            $('predict').disabled = !model || predicting;
            $('ai-message').textContent = model ? 'Ảnh đã sẵn sàng. Đang nhận diện...' : 'Ảnh đã tải. Nạp mô hình hoặc xác nhận thủ công.';
            refresh();
            if (model) enqueuePrediction();
        }
        catch (_) {
            E.toast('Không đọc được ảnh. Hãy thử JPG hoặc PNG.');
        }
    };
    const stopCamera = () => {
        stream?.getTracks().forEach(t => t.stop());
        stream = null;
        $('camera-video').srcObject = null;
        $('camera-video').hidden = true;
        $('camera-shot').hidden = true;
        $('camera-stop').hidden = true;
    };
    const sample = () => {
        ++imageVersion;
        image = null;
        if (objectURL) {
            URL.revokeObjectURL(objectURL);
            objectURL = null;
        }
        const x = item($('scan-sample').value);
        $('scan-item').value = x.id;
        resetDetails();
        $('scan-preview').innerHTML = `<div><div style="font-size:72px">${({
            plastic: '♻',
            paper: '▤',
            food: '❧',
            metal: '◈',
            other: '⚠'
        })[x.group]}</div><strong>${esc(x.name)}</strong><p>Mẫu học tập, không chạy AI</p></div>`;
        $('predict').disabled = true;
        $('ai-message').textContent = 'Mẫu học tập: nhãn đã biết, không phải kết quả AI.';
        clearPrediction();
    };
    const script = src => new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src;
        s.onload = resolve;
        s.onerror = () => reject(Error('Không tải được thư viện AI.'));
        document.head.append(s);
    });
    $('load-model').addEventListener('click', async () => {
        loadingModel = true;
        $('load-model').disabled = true;
        $('predict').disabled = true;
        model = null;
        clearPrediction();
        $('ai-message').textContent = 'Đang nạp mô hình...';
        $('model-status').textContent = '● Đang nạp AI';
        try {
            const url = new URL($('model-url').value.trim().replace(/\/?$/, '/'), location.href);
            if (!['http:', 'https:'].includes(url.protocol))
                throw Error('Dùng Live Server (http://localhost) để nạp mô hình.');
            if (!window.tf)
                await script('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js');
            if (!window.tmImage)
                await script('https://cdn.jsdelivr.net/npm/@teachablemachine/image@0.8.5/dist/teachablemachine-image.min.js');
            model = await tmImage.load(new URL('model.json', url).href, new URL('metadata.json', url).href);
            $('ai-message').textContent = 'Mô hình đã nạp. Tải ảnh hoặc chụp để tự động nhận diện.';
            $('model-status').textContent = '● AI đã nạp';
            $('predict').disabled = !image;
        }
        catch (e) {
            $('ai-message').textContent = 'Chưa nạp được mô hình: ' + e.message;
            $('model-status').textContent = '● Chưa nạp AI';
        }
        finally {
            loadingModel = false;
            $('load-model').disabled = false;
            if (model && image) enqueuePrediction();
        }
    });
    function enqueuePrediction() {
        const requestedVersion = imageVersion, requestedModel = model;
        if (!requestedModel || !image) return;
        queue = queue.catch(() => {}).then(async () => {
            if (requestedVersion !== imageVersion || requestedModel !== model || !image) return;
            await predictImage();
        });
    }
    async function predictImage() {
        if (!model || !image)
            return;
        const threshold = E.num('threshold', 0, 100);
        if (threshold === null)
            return E.toast('Ngưỡng phải từ 0 đến 100.');
        const version = imageVersion, currentModel = model, currentImage = image;
        predicting = true;
        $('ai-message').textContent = 'Đang nhận diện ảnh...';
        $('predict').disabled = true;
        $('load-model').disabled = true;
        try {
            const p = (await currentModel.predict(currentImage)).sort((a, b) => b.probability - a.probability);
            if (version !== imageVersion || currentModel !== model || !p.length)
                return;
            const top = p[0], mapped = profiles.resolve(top.className);
            const accepted = top.probability * 100 >= threshold && mapped && mapped !== 'unknown';
            last = {
                label: top.className,
                id: accepted ? mapped : 'unknown',
                score: top.probability,
                threshold
            };
            $('prediction-list').innerHTML = E.bars(p.slice(0, 5).map(x => ({
                label: x.className,
                value: x.probability * 100,
                text: E.fmt(x.probability * 100, 1) + '%'
            })), 100);
            $('scan-item').value = last.id;
            resetDetails();
            $('scan-confirm').checked = false;
            $('ai-message').textContent = accepted ? 'Dự đoán: ' + top.className + '. Hãy xác nhận lại.' : 'Chưa đủ căn cứ hoặc nhãn chưa ánh xạ. Xác nhận thủ công.';
            refresh();
        }
        catch (e) {
            if (version === imageVersion) { $('ai-message').textContent = 'Lỗi nhận diện: ' + e.message; E.toast('Lỗi nhận diện: ' + e.message); }
        }
        finally {
            predicting = false;
            $('predict').disabled = !model || !image || loadingModel;
            $('load-model').disabled = loadingModel;
        }
    }
    $('predict').addEventListener('click', enqueuePrediction);
    E.options('scan-item', data.items, 'unknown');
    E.options('scan-sample', data.items, 'bottle');
    $('scan-sample').addEventListener('change', sample);
    $('scan-file').addEventListener('change', e => {
        const f = e.target.files[0];
        if (!f)
            return;
        if (!f.type.startsWith('image/') || f.size > 15 * 1024 * 1024)
            return E.toast('Chọn ảnh tối đa 15 MB.');
        if (objectURL)
            URL.revokeObjectURL(objectURL);
        objectURL = URL.createObjectURL(f);
        setImage(objectURL);
        e.target.value = '';
    });
    $('camera-start').addEventListener('click', async () => {
        try {
            stopCamera();
            if (!navigator.mediaDevices?.getUserMedia)
                throw Error('Cần localhost hoặc HTTPS.');
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
            if ($('scan').hidden) {
                stopCamera();
                return;
            }
            $('camera-video').srcObject = stream;
            $('camera-video').hidden = false;
            $('camera-shot').hidden = false;
            $('camera-stop').hidden = false;
        }
        catch (e) {
            E.toast('Không mở được camera: ' + e.message);
        }
    });
    $('camera-shot').addEventListener('click', () => {
        const v = $('camera-video');
        if (!v.videoWidth)
            return E.toast('Camera chưa sẵn sàng.');
        const c = document.createElement('canvas');
        c.width = v.videoWidth;
        c.height = v.videoHeight;
        c.getContext('2d').drawImage(v, 0, 0);
        setImage(c.toDataURL('image/jpeg', .9));
        stopCamera();
    });
    $('camera-stop').addEventListener('click', stopCamera);
    E.on(['scan-item', 'scan-polymer', 'scan-condition', 'scan-accept'], 'change', () => {
        $('scan-confirm').checked = false;
        refresh();
    });
    $('scan-confirm').addEventListener('change', refresh);
    $('scan-save').addEventListener('click', () => {
        if (!$('scan-confirm').checked)
            return;
        const x = item($('scan-item').value), d = E.decision(x, $('scan-condition').value, $('scan-accept').value);
        E.record('scan', x.name, {
            decision: d.label,
            polymer: $('scan-polymer').value,
            condition: $('scan-condition').value,
            accept: $('scan-accept').value,
            prediction: last,
            source: last ? 'AI + xác nhận' : 'Xác nhận thủ công / mẫu'
        }, ['law', 'guide', ...x.sources]);
    });
    $('scan-material').addEventListener('click', () => {
        const x = item($('scan-item').value);
        const polymer = $('scan-polymer').value;
        const known = {
            PET: 'pet',
            HDPE: 'pe',
            LDPE: 'pe',
            PP: 'pp',
            PS: 'ps'
        };
        $('material-select').value = x.group === 'plastic' ? (known[polymer] || 'unknown') : x.material;
        $('material-select').dispatchEvent(new Event('change'));
        $('materials').scrollIntoView({behavior:'smooth',block:'start'});
    });
E.scan = { stopCamera, getLast: () => last };

refresh();


// Tu dong nap mo hinh AI khi khoi dong website

const autoLoadModel = () => {

    const modelUrl = $('model-url').value.trim();

    if (
        modelUrl.startsWith(
            'https://teachablemachine.withgoogle.com/models/'
        )
    ) {
        $('load-model').click();
    }

};

if (document.readyState === 'complete') {

    autoLoadModel();

} else {

    window.addEventListener(
        'load',
        autoLoadModel,
        { once: true }
    );

}

// Khoi tao ho so khoa hoc

try {

    refresh();

} catch (error) {

    console.error(
        'Loi khoi tao ho so khoa hoc:',
        error
    );

}

})();
