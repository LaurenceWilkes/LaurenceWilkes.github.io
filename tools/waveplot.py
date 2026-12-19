import matplotlib.pyplot as plt
import numpy as np

X = np.arange(0, 1, 0.01)
X += 2 * np.random.rand() - 1
Y = np.arange(0, 1, 0.01)
X, Y = np.meshgrid(X, Y)
R = 0.09 * np.sin(8 * X + 5 * Y)
Z = np.exp(-90 * (Y - 0.71 - R) ** 2)

fig, ax = plt.subplots(subplot_kw={"projection": "3d"})
ax.plot_surface(X, Y, Z, vmin=Z.min() * 2, cmap="Blues")
ax.view_init(elev=90.0, azim=90.0)

ax.set(xticklabels=[],
       yticklabels=[],
       zticklabels=[])

plt.show()
