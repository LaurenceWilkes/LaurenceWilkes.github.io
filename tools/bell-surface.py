from pathlib import Path

import numpy as np
import matplotlib.pyplot as plt
from matplotlib.transforms import Bbox

c = 1.3

x = np.linspace(-10, 10, 100)
X, Y = np.meshgrid(x, x)
Z = np.exp(-((X - 2)**2 + (Y + 3)**2) / (2*c**2))

fig, ax = plt.subplots(subplot_kw={"projection": "3d"})
ax.set_axis_off()
ax.plot_surface(X, Y, Z, cmap="magma")
ax.view_init(elev=20, azim=50)
ax.set_box_aspect((1, 1, 0.25))

output = Path(__file__).resolve().parents[1] / "images/ripple-simulation/bell-surface.svg"
plt.savefig(output, transparent=True,
            bbox_inches=Bbox.from_bounds(1.7, 1.5, 3.3, 1.3))
