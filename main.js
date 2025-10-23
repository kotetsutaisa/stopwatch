
const fmt = (totalAt) => {
  const hh = String(Math.floor(totalAt / 3600000)).padStart(2, '0');
  const mm = String(Math.floor((totalAt % 3600000) / 60000)).padStart(2, '0');
  const ss = String(Math.floor((totalAt % 60000) / 1000)).padStart(2, '0');
  const cs = String(Math.floor((totalAt % 1000) / 10)).padStart(2, '0');

  return { hh, mm, ss, cs };
}

const state = {
  running: false,
  listener: null,
  totalAt: 0,

  set (newValue) {
    this.running = newValue;
    if (this.listener) this.listener(this.running);
  },

  subscribe(fn) {
    this.listener = fn;
  },
};

let rafId = null;
let last = null;

function loop () {
  const now = performance.now();
  state.totalAt += now -last;
  last = now;
  const { hh, mm, ss, cs } = fmt(state.totalAt);
  $('#hh').text(hh);
  $('#mm').text(mm);
  $('#ss').text(ss);
  $('#cs').text(cs);
  if (state.running) {
    rafId = requestAnimationFrame(loop);
  }
}

function timer (running) {
  if (running) {
    last = performance.now();
    if (rafId == null) rafId = requestAnimationFrame(loop);
    $('#start').prop('disabled', true);
    $('#stop').prop('disabled', false);
    $('#start').addClass('disabled');
    $('#stop').removeClass('disabled');
  } else {
    if (rafId != null) {
      cancelAnimationFrame(rafId);
      rafId = null;
      $('#start').prop('disabled', false);
      $('#stop').prop('disabled', true);
      $('#start').removeClass('disabled');
      $('#stop').addClass('disabled');
    }
  }
}

state.subscribe(timer);

$('#start').on('click', function () {
  if (!state.running) {
    state.set(!state.running);
  }
});

$('#stop').on('click', function () {
  if (state.running) {
    state.set(!state.running);
  }
});

$('#reset').on('click', function () {
  if (state.running) state.set(false);

  state.totalAt = 0;
  last = null;

  const hh = '00', mm = '00', ss = '00', cs = '00';
  $('#hh').text(hh);
  $('#mm').text(mm);
  $('#ss').text(ss);
  $('#cs').text(cs);

  $('#start').prop('disabled', false);
  $('#stop').prop('disabled', true);
  $('#start').removeClass('disabled');
  $('#stop').addClass('disabled');
});

