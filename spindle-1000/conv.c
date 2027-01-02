// Freestanding, interleaved float32, no imports. Filter order is Y X input output.
// One output channel group at a time keeps the accumulator in a SIMD register.
typedef float four __attribute__((vector_size(16)));

__attribute__((export_name("conv")))
void conv(const float *x, float *y, const float *weights, const float *bias,
          int n, int inputs, int outputs, int scale) {
    const int width = n / scale;
    for (int row = 0; row < n; ++row) {
        for (int col = 0; col < n; ++col) {
            for (int group = 0; group < outputs; group += 4) {
                four sum = *(const four *)(bias + group);
                for (int dy = -1; dy <= 1; ++dy) {
                    int r = row + dy;
                    if (r < 0 || r >= n) continue;
                    for (int dx = -1; dx <= 1; ++dx) {
                        int c = col + dx;
                        if (c < 0 || c >= n) continue;
                        const float *src = x + ((r/scale)*width + c/scale)*inputs;
                        int offset = ((dy+1)*3 + dx+1)*inputs;
                        const float *w = weights + offset*outputs + group;
                        for (int k = 0; k < inputs; ++k, w += outputs)
                            sum += src[k] * *(const four *)w;
                    }
                }
                if (scale == 2)
                    sum = __builtin_wasm_max_f32x4(sum, sum * .2f);
                *(four *)(y + group) = sum;
            }
            y += outputs;
        }
    }
}
